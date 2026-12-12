<?php

/*
 * SPDX-License-Identifier: MIT
 */

declare(strict_types=1);

namespace Frootbox\MigrateFrootbox1\Source;

use Doctrine\DBAL\Connection;

/**
 * Reads an installation of Frootbox 1 straight from its database and
 * changes nothing there (decision 0064).
 *
 * Texts and files hang on their owners by UID. Owners besides pages,
 * blocks, plugins and widgets are objects in assets, whatever their
 * repository is called. Contact persons live in a table of their own
 * and hang on their plugin as the list "persons".
 */
final readonly class SiteReader
{
    private const array OWNERS = ['Pages', 'Blocks', 'ContentElements', 'Widgets', 'Contacts', 'Categories'];

    /** Columns of a contact person that the mapping can name like texts. */
    private const array PERSON = ['gender', 'title', 'firstName', 'lastName', 'position', 'company', 'phone', 'phone2', 'fax', 'email', 'street', 'streetNumber', 'zipcode', 'city', 'facebook', 'instagram', 'xing', 'linkedin', 'twitter', 'youtube', 'twitch'];

    /**
     * Frootbox 1 shows a row to visitors from visibility 2 on; 1 is only
     * for editors who are signed in, 0 hidden.
     */
    private const int PUBLIC = 2;

    public function __construct(private Connection $connection) {}

    public function read(): Site
    {
        $contents = [];
        $content = static function (string $key) use (&$contents): Content {
            return $contents[$key] ??= new Content();
        };

        foreach ($this->rows('SELECT uid, language, text, config FROM content_texts ORDER BY id') as $row) {
            $uid = Uid::parse(Row::string($row, 'uid'));

            if (null !== $uid) {
                $content(self::key($uid))->texts[$uid->field][Row::string($row, 'language')] = new Text(
                    $uid->field,
                    Row::string($row, 'language'),
                    null === ($row['text'] ?? null) ? null : Row::string($row, 'text'),
                    Row::json($row, 'config'),
                );
            }
        }

        $files = [];

        // Frootbox 1 shows the file of a field with the highest orderId.
        foreach ($this->rows('SELECT * FROM files ORDER BY orderId DESC, id') as $row) {
            $uid = Uid::parse(Row::string($row, 'uid'));
            $config = Row::json($row, 'config');
            $file = new File(
                Row::int($row, 'id'),
                null === $uid ? '' : $uid->field,
                Row::string($row, 'name'),
                Row::string($row, 'type'),
                Row::int($row, 'size'),
                Row::string($row, 'path'),
                Row::string($row, 'copyright'),
                Row::string($row, 'title'),
                Row::pathString($config, 'caption'),
                trim(Row::pathString($config, 'link')),
            );
            $files[$file->id] = $file;

            if (null !== $uid) {
                $content(self::key($uid))->files[$uid->field][] = $file;
            }
        }

        $items = [];

        foreach ($this->rows('SELECT * FROM assets ORDER BY orderId DESC, id') as $row) {
            $id = Row::int($row, 'id');
            $item = new Item(
                $id,
                Row::string($row, 'className'),
                Row::string($row, 'title'),
                Row::int($row, 'parentId'),
                Row::int($row, 'orderId'),
                self::shown($row),
                Row::json($row, 'config'),
                $content('asset:' . $id),
                '' !== Row::string($row, 'dateStart') ? Row::string($row, 'dateStart') : Row::string($row, 'date'),
            );
            $items[$id] = $item;
            $uid = Uid::parse(Row::string($row, 'uid'));

            if (null !== $uid) {
                $content(self::key($uid))->items[$uid->field][] = $item;
            } elseif (Row::int($row, 'pluginId') > 0) {
                $content('ContentElements:' . Row::int($row, 'pluginId'))->items['items'][] = $item;
            }
        }

        $persons = [];

        foreach ($this->persons() as $pluginId => $row) {
            $persons[Row::int($row, 'id')] = $person = new Item(
                Row::int($row, 'id'),
                Row::string($row, 'className'),
                trim(Row::string($row, 'firstName') . ' ' . Row::string($row, 'lastName')),
                0,
                Row::int($row, 'orderId'),
                self::shown($row),
                array_filter(array_intersect_key($row, array_flip(self::PERSON)) + ['address' => self::address($row)], static fn(mixed $value): bool => \is_string($value) && '' !== $value) + Row::json($row, 'config'),
                $content('Contacts:' . Row::int($row, 'id')),
            );
            $content('ContentElements:' . $pluginId)->items['persons'][] = $person;
        }

        // The persons of a category as Frootbox 1 groups them, e.g. "category-19",
        // highest orderId of the link first, each with the position it has there.
        foreach ($this->categorized() as $row) {
            $person = $persons[Row::int($row, 'itemId')] ?? null;

            if (null === $person) {
                continue;
            }

            $position = Row::pathString(Row::json($row, 'config'), 'position');
            $content('ContentElements:' . Row::int($row, 'pluginId'))->items['category-' . Row::int($row, 'categoryId')][] = new Item(
                $person->id,
                $person->className,
                $person->title,
                0,
                Row::int($row, 'orderId'),
                $person->visible,
                '' === $position ? $person->config : ['position' => $position] + $person->config,
                $person->content,
            );
        }

        // The albums of an image gallery: each category with images, in the
        // order of the tree, named by the categories above it, e.g. "2025 – Rehkitze".
        $trail = [];

        foreach ($this->categories() as $row) {
            $uid = Uid::parse(Row::string($row, 'uid'));
            $id = Row::int($row, 'id');
            [$root, $left, $right] = [Row::int($row, 'rootId'), Row::int($row, 'lft'), Row::int($row, 'rgt')];
            $trail = array_filter($trail, static fn(array $above): bool => $above[0] === $root && $above[1] < $left && $above[2] > $right);
            $titles = array_column($trail, 3);
            $trail[] = [$root, $left, $right, Row::string($row, 'title')];

            if (null === $uid || 'categories' !== $uid->field || 0 === Row::int($row, 'parentId') || [] === ($content('Categories:' . $id)->files['images'] ?? [])) {
                continue;
            }

            $content('ContentElements:' . $uid->id)->items['albums'][] = new Item(
                $id,
                Row::string($row, 'className'),
                implode(' – ', [...\array_slice($titles, 1), Row::string($row, 'title')]),
                Row::int($row, 'parentId'),
                Row::int($row, 'lft'),
                self::shown($row),
                [],
                $content('Categories:' . $id),
            );
        }

        $pages = [];
        $languages = [];
        $aliases = $this->aliases();

        foreach ($this->rows('SELECT * FROM pages ORDER BY lft, id') as $row) {
            $page = new Page(
                Row::int($row, 'id'),
                Row::int($row, 'parentId'),
                Row::int($row, 'lft'),
                Row::string($row, 'language'),
                Row::string($row, 'title'),
                self::livePath(trim(Row::string($row, 'alias'), '/'), Row::int($row, 'id'), Row::string($row, 'language'), $aliases),
                Row::string($row, 'type'),
                Row::string($row, 'visibility'),
                Row::json($row, 'config'),
            );
            $page->content = $content('Pages:' . $page->id);
            $pages[$page->id] = $page;
            $languages[$page->language] = true;
        }

        // Frootbox 1 shows blocks by orderId, highest first; NULL comes last.
        foreach ($this->rows('SELECT * FROM blocks ORDER BY orderId IS NULL, orderId DESC, id') as $row) {
            $uid = Uid::parse(Row::string($row, 'uid'));

            if (null === $uid || 'Pages' !== $uid->owner || !isset($pages[$uid->id])) {
                continue;
            }

            $page = $pages[$uid->id];

            $id = Row::int($row, 'id');
            $page->blocks[] = new Block(
                $id,
                $uid->field,
                Row::string($row, 'blockId'),
                Row::string($row, 'className'),
                Row::nullableInt($row, 'orderId'),
                self::shown($row),
                Row::json($row, 'config'),
                $content('Blocks:' . $id),
                self::template($row),
            );
        }

        // Frootbox 1 shows the plugins of a socket by orderId, highest first (index.php);
        // MySQL gives plugins with the same orderId the newest first.
        foreach ($this->rows('SELECT * FROM content_elements ORDER BY orderId DESC, id DESC') as $row) {
            $page = $pages[Row::int($row, 'pageId')] ?? null;

            if (null === $page) {
                continue;
            }

            $id = Row::int($row, 'id');
            $page->elements[] = new Element(
                $id,
                Row::string($row, 'socket'),
                Row::string($row, 'className'),
                Row::string($row, 'title'),
                Row::int($row, 'orderId'),
                self::shown($row),
                Row::json($row, 'config'),
                $content('ContentElements:' . $id),
                'Inherited' === Row::string($row, 'inheritance'),
            );
        }

        $this->sort($pages);
        $this->inherit($pages);

        $widgets = [];

        foreach ($this->rows('SELECT id, className, config FROM content_widgets') as $row) {
            $id = Row::int($row, 'id');
            $widgets[$id] = new Widget($id, Row::string($row, 'className'), Row::json($row, 'config'), $content('Widgets:' . $id));
        }

        return new Site($pages, $this->navigations(), $aliases, $items, $files, array_map(strval(...), array_keys($languages)), $widgets);
    }

    /**
     * The extension the template of a block comes from, e.g.
     * HerrUndFrauPixelExt/BlocksLibrary; empty in databases without the columns.
     *
     * @param array<string, mixed> $row
     */
    private static function template(array $row): string
    {
        $vendor = Row::string($row, 'vendorId');
        $extension = Row::string($row, 'extensionId');

        return '' === $vendor || '' === $extension ? '' : $vendor . '/' . $extension;
    }

    /**
     * @return list<Navigation>
     */
    private function navigations(): array
    {
        $items = [];

        // As Frootbox 1 shows them: highest orderId first, NULL last.
        foreach ($this->rows('SELECT * FROM navigations_items ORDER BY orderId IS NULL, orderId DESC, id') as $row) {
            $items[Row::int($row, 'navId')][] = new NavigationItem(
                Row::int($row, 'id'),
                Row::int($row, 'parentId'),
                Row::string($row, 'title'),
                Row::string($row, 'className'),
                Row::json($row, 'config'),
                self::shown($row),
                Row::string($row, 'language'),
            );
        }

        $navigations = [];

        foreach ($this->rows('SELECT * FROM navigations ORDER BY id') as $row) {
            $navigations[] = new Navigation(Row::int($row, 'id'), Row::string($row, 'navId'), Row::string($row, 'title'), $items[Row::int($row, 'id')] ?? []);
        }

        return $navigations;
    }

    /**
     * @return list<Alias>
     */
    private function aliases(): array
    {
        $aliases = [];

        foreach ($this->rows('SELECT * FROM aliases ORDER BY id') as $row) {
            $parts = explode('\\', Row::string($row, 'itemModel'));
            $config = Row::json($row, 'config');
            $aliases[] = new Alias(
                trim(Row::string($row, 'alias'), '/'),
                Row::int($row, 'itemId'),
                end($parts),
                Row::string($row, 'language'),
                Row::int($row, 'status'),
                Row::pathString($config, 'target'),
                Row::pathString($config, 'seo', 'title'),
                Row::pathString($config, 'seo', 'description'),
                Row::int($row, 'pageId'),
            );
        }

        return $aliases;
    }

    /**
     * The address a page has live in Frootbox 1. Since 2026-11 Frootbox 1
     * keeps an address without a UID reserved, also against its own page:
     * saving the page then writes "impressum-1" to pages.alias although
     * "impressum" still leads to it with status 200 (start page: "" and
     * "-1"). The router of Frootbox 1 serves both; the older one without
     * the counter is the address the website had (decision 0356).
     *
     * @param list<Alias> $aliases
     */
    private static function livePath(string $path, int $page, string $language, array $aliases): string
    {
        if (1 !== preg_match('/^(.*)-\d+$/', $path, $match)) {
            return $path;
        }

        foreach ($aliases as $alias) {
            if ('Pages' === $alias->owner && $page === $alias->itemId && $language === $alias->language && 200 === $alias->status && $match[1] === $alias->path) {
                return $alias->path;
            }
        }

        return $path;
    }

    /**
     * The address of a contact person in two lines, e.g. "Hauptstraße 1\n12345 Musterstadt".
     *
     * @param array<string, mixed> $row
     */
    private static function address(array $row): string
    {
        $lines = [
            trim(Row::string($row, 'street') . ' ' . Row::string($row, 'streetNumber')),
            trim(Row::string($row, 'zipcode') . ' ' . Row::string($row, 'city')),
        ];

        return implode("\n", array_filter($lines, static fn(string $line): bool => '' !== $line));
    }

    /**
     * The categories of image galleries, as a tree by lft.
     *
     * @return list<array<string, mixed>>
     */
    private function categories(): array
    {
        if (!$this->connection->createSchemaManager()->tablesExist(['categories'])) {
            return [];
        }

        return array_values(array_filter(
            $this->rows('SELECT * FROM categories ORDER BY rootId, lft'),
            static fn(array $row): bool => str_ends_with(Row::string($row, 'className'), '\\Images\\Persistence\\Category'),
        ));
    }

    /**
     * The links of contact persons to the categories of their plugin.
     *
     * @return \Generator<int, array<string, mixed>>
     */
    private function categorized(): \Generator
    {
        if (!$this->connection->createSchemaManager()->tablesExist(['categories_2_items'])) {
            return;
        }

        foreach ($this->rows('SELECT * FROM categories_2_items WHERE pluginId IS NOT NULL ORDER BY categoryId, orderId DESC, id') as $row) {
            if (str_ends_with(Row::string($row, 'itemClass'), '\\HelpAndSupport\\Persistence\\Contact')) {
                yield $row;
            }
        }
    }

    /**
     * Contact persons by plugin, as Frootbox 1 shows them: highest orderId first.
     *
     * @return \Generator<int, array<string, mixed>>
     */
    private function persons(): \Generator
    {
        if (!$this->connection->createSchemaManager()->tablesExist(['persons'])) {
            return;
        }

        foreach ($this->rows('SELECT * FROM persons WHERE pluginId IS NOT NULL ORDER BY orderId DESC, id') as $row) {
            yield Row::int($row, 'pluginId') => $row;
        }
    }

    private static function key(Uid $uid): string
    {
        return \in_array($uid->owner, self::OWNERS, true) ? $uid->key() : 'asset:' . $uid->id;
    }

    /**
     * @return list<array<string, mixed>>
     */
    private function rows(string $sql): array
    {
        $rows = [];

        foreach ($this->connection->fetchAllAssociative($sql) as $row) {
            $rows[] = Row::map($row);
        }

        return $rows;
    }

    /**
     * Frootbox 1 shows an element marked "Inherited" on its page and on
     * every page below, e.g. a slider with images per page, sorted in
     * with the elements of the page by orderId.
     *
     * @param array<int, Page> $pages
     */
    private function inherit(array $pages): void
    {
        $inherited = [];

        foreach ($pages as $page) {
            foreach ($page->elements as $element) {
                if ($element->inherited) {
                    $inherited[$page->id][] = $element;
                }
            }
        }

        foreach ($pages as $page) {
            $added = [];
            $seen = [$page->id => true];

            for ($parent = $pages[$page->parentId] ?? null; null !== $parent && !isset($seen[$parent->id]); $parent = $pages[$parent->parentId] ?? null) {
                $seen[$parent->id] = true;
                $added = [...$added, ...$inherited[$parent->id] ?? []];
            }

            if ([] !== $added) {
                $elements = [...$page->elements, ...$added];
                usort($elements, static fn(Element $a, Element $b): int => [$b->orderId, $b->id] <=> [$a->orderId, $a->id]);
                $page->elements = $elements;
            }
        }
    }

    /**
     * The objects of a plugin in the order its view shows them, where it
     * is not that of orderId: links by their setting, articles and videos
     * newest first. The video gallery shows every video, whatever its
     * visibility.
     *
     * @param array<int, Page> $pages
     */
    private function sort(array $pages): void
    {
        foreach ($pages as $page) {
            foreach ($page->elements as $element) {
                $items = $element->content->items['items'] ?? [];

                if ([] === $items) {
                    continue;
                }

                $by = match ($element->plugin()) {
                    'Core/HelpAndSupport/Links' => match (Row::pathString($element->config, 'sorting')) {
                        'NewestFirst' => static fn(Item $a, Item $b): int => [$b->date, $b->id] <=> [$a->date, $a->id],
                        'OldestFirst' => static fn(Item $a, Item $b): int => [$a->date, $a->id] <=> [$b->date, $b->id],
                        'Manual' => null,
                        default => static fn(Item $a, Item $b): int => [$a->title, $a->id] <=> [$b->title, $b->id],
                    },
                    'Core/News/News', 'Core/Video/Gallery' => static fn(Item $a, Item $b): int => [$b->date, $b->id] <=> [$a->date, $a->id],
                    default => null,
                };

                if ('Core/Video/Gallery' === $element->plugin()) {
                    $items = array_map(static fn(Item $item): Item => new Item($item->id, $item->className, $item->title, $item->parentId, $item->orderId, true, $item->config, $item->content, $item->date), $items);
                }

                if (null !== $by) {
                    usort($items, $by);
                }

                $element->content->items['items'] = $items;
            }
        }
    }

    /**
     * @param array<string, mixed> $row
     */
    private static function shown(array $row): bool
    {
        return Row::int($row, 'visibility') >= self::PUBLIC;
    }
}
