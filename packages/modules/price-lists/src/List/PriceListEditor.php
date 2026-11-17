<?php

/*
 * SPDX-License-Identifier: MIT
 */

declare(strict_types=1);

namespace Frootbox\PriceLists\List;

use Frootbox\Core\Action\InvalidInputException;
use Frootbox\Core\Language\Languages;
use Frootbox\Core\Revision\RevisionStore;
use Frootbox\Core\Support\Message;
use Frootbox\Database\EntityNotFoundException;
use Frootbox\Database\Ulid;

/**
 * Changes price lists (decision 0368): every change goes into the draft,
 * the website shows the published version. The actions call it.
 */
final readonly class PriceListEditor
{
    /** Lengths of the texts of a list */
    public const array LIST_TEXTS = ['title' => 200, 'intro' => 1000, 'note' => 500];

    /** Lengths of the texts of a section */
    public const array SECTION_TEXTS = ['title' => 200, 'text' => 1000];

    /** Lengths of the texts of an item */
    public const array ITEM_TEXTS = ['name' => 200, 'text' => 1000];

    public const int LABEL_LENGTH = 60;

    public const int NUMBER_LENGTH = 20;

    public const int MAX_SECTIONS = 50;

    public const int MAX_ITEMS = 500;

    public const int MAX_PRICES = 4;

    public function __construct(
        private PriceListStore $store,
        private RevisionStore $revisions,
        private Languages $languages,
    ) {}

    /**
     * Saves a draft. Drafts may be unfinished, e.g. without items; the
     * rest is checked when publishing (decision 0101).
     *
     * @throws EntityNotFoundException
     */
    public function saveDraft(string $id, PriceListData $data): PriceListDetails
    {
        $this->revisions->saveDraft(PriceListStore::TYPE, $id, $data->toArray());

        return $this->store->details($id);
    }

    /**
     * Applies texts by language to the current ones. A language set to
     * null is removed; texts left out are kept.
     *
     *     {"de": {"title": "Kaffee", "text": "Frisch geröstet"}, "en": null}
     *
     * @param array<mixed>                         $input
     * @param array<string, array<string, string>> $current
     * @param array<string, int>                   $lengths The keys of the texts with their most characters
     *
     * @return array<string, array<string, string>>
     *
     * @throws InvalidInputException
     */
    public function texts(string $action, array $input, array $current, array $lengths, string $at = '/translations'): array
    {
        $errors = [];

        foreach ($this->byLanguage($action, $input, $at) as $language => $value) {
            if (null === $value) {
                unset($current[$language]);

                continue;
            }

            $texts = [];

            foreach ($lengths as $key => $length) {
                $texts[$key] = $this->text($value, $key, $current[$language][$key] ?? '', $length, $at . '/' . $language, $errors);
            }

            $current[$language] = $texts;
        }

        if ([] !== $errors) {
            throw new InvalidInputException($action, $errors);
        }

        return $current;
    }

    /**
     * @throws InvalidInputException
     */
    public function currency(string $action, string $currency): string
    {
        $currency = strtoupper(trim($currency));

        return 1 === preg_match(PriceListData::CURRENCY_PATTERN, $currency) ? $currency : throw new InvalidInputException($action, ['/currency' => new Message('must be a currency code such as "EUR" or "CHF".')]);
    }

    /**
     * @throws InvalidInputException
     */
    public function number(string $action, string $number): string
    {
        $number = trim($number);

        return mb_strlen($number) <= self::NUMBER_LENGTH ? $number : throw new InvalidInputException($action, ['/number' => new Message('may have at most {count} characters.', ['count' => self::NUMBER_LENGTH])]);
    }

    /**
     * The prices of an item, replacing the ones before:
     *
     *     [{"amount": "9.50", "labels": {"de": "250 g"}}, {"amount": 32, "labels": {"de": "1 kg"}}]
     *
     * An amount is a number or a text with at most two places, a comma is
     * fine as well ("9,50").
     *
     * Labels left out keep the ones of the price at the same place before,
     * so a form in one language leaves the others as they are.
     *
     * @param array<mixed> $input
     * @param list<Price>  $current
     *
     * @return list<Price>
     *
     * @throws InvalidInputException
     */
    public function prices(string $action, array $input, array $current = []): array
    {
        if ([] !== $input && !array_is_list($input)) {
            throw new InvalidInputException($action, ['/prices' => new Message('must be a list, e.g. [{"amount": "9.50", "labels": {"de": "250 g"}}].')]);
        }

        if (\count($input) > self::MAX_PRICES) {
            throw new InvalidInputException($action, ['/prices' => new Message('may have at most {count} prices.', ['count' => self::MAX_PRICES])]);
        }

        $errors = [];
        $prices = [];

        foreach ($input as $index => $price) {
            $at = '/prices/' . $index;

            if (!\is_array($price)) {
                $errors[$at] = new Message('must be an object with an amount.');

                continue;
            }

            // An empty row of a form is no price.
            if (null === ($price['amount'] ?? null) || '' === (\is_string($price['amount']) ? trim($price['amount']) : false)) {
                continue;
            }

            $amount = self::amount($price['amount']);

            if (null === $amount) {
                $errors[$at . '/amount'] = new Message('must be an amount such as 9.50.');
            }

            $labels = $current[$index]->labels ?? [];
            $given = $price['labels'] ?? [];

            if (!\is_array($given) || ([] !== $given && array_is_list($given))) {
                $errors[$at . '/labels'] = new Message('must be an object by language code, e.g. {"de": "250 g"}.');
            } else {
                foreach ($given as $language => $label) {
                    $language = (string) $language;

                    if (!$this->languages->has($language)) {
                        $errors[$at . '/labels/' . $language] = new Message('The website has no language "{language}".', ['language' => $language]);
                    } elseif (null !== $label && !\is_string($label)) {
                        $errors[$at . '/labels/' . $language] = new Message('must be a text.');
                    } elseif (null !== $label && mb_strlen(trim($label)) > self::LABEL_LENGTH) {
                        $errors[$at . '/labels/' . $language] = new Message('may have at most {count} characters.', ['count' => self::LABEL_LENGTH]);
                    } elseif (null !== $label && '' !== trim($label)) {
                        $labels[$language] = trim($label);
                    } else {
                        unset($labels[$language]);
                    }
                }
            }

            $prices[] = new Price($amount ?? '0.00', Texts::sorted($this->languages, $labels));
        }

        if ([] !== $errors) {
            throw new InvalidInputException($action, $errors);
        }

        return $prices;
    }

    /**
     * An amount as kept, e.g. "9.50" for 9.5 or "9,5"; null if it is none.
     */
    public static function amount(mixed $value): ?string
    {
        if (\is_int($value)) {
            $value = (string) $value;
        } elseif (\is_float($value)) {
            $cents = round($value * 100);

            if (abs($value * 100 - $cents) > 0.000001) {
                return null;
            }

            $value = \sprintf('%.2F', $cents / 100);
        }

        if (!\is_string($value) || 1 !== preg_match('/^(\d{1,7})(?:[.,](\d{1,2}))?$/', trim($value), $match)) {
            return null;
        }

        return (string) (int) $match[1] . '.' . str_pad($match[2] ?? '', 2, '0');
    }

    /**
     * The list with a new section at a position from 0, else at the end.
     *
     * @param array<string, array<string, string>> $translations
     *
     * @return array{PriceListData, string} The list and the key of the section
     *
     * @throws InvalidInputException
     */
    public function addSection(string $action, PriceListData $data, array $translations, ?int $position = null): array
    {
        if (\count($data->sections) >= self::MAX_SECTIONS) {
            throw new InvalidInputException($action, ['/id' => new Message('A price list has at most {count} sections.', ['count' => self::MAX_SECTIONS])]);
        }
        $section = new Section(Ulid::generate(), $translations);

        return [$data->with(sections: self::insert($data->sections, $section, $position)), $section->key];
    }

    /**
     * The list with a section replaced and, with a position, moved.
     *
     * @throws InvalidInputException
     */
    public function replaceSection(string $action, PriceListData $data, Section $section, ?int $position = null): PriceListData
    {
        $this->sectionOf($action, $data, $section->key);
        $sections = array_map(static fn(Section $each): Section => $each->key === $section->key ? $section : $each, $data->sections);

        if (null !== $position) {
            $sections = self::insert(array_values(array_filter($sections, static fn(Section $each): bool => $each->key !== $section->key)), $section, $position);
        }

        return $data->with(sections: $sections);
    }

    /**
     * The list without a section and its items.
     *
     * @throws InvalidInputException
     */
    public function removeSection(string $action, PriceListData $data, string $key): PriceListData
    {
        $this->sectionOf($action, $data, $key);

        return $data->with(sections: array_values(array_filter($data->sections, static fn(Section $each): bool => $each->key !== $key)));
    }

    /**
     * The list with a new item in a section.
     *
     * @param array<string, array<string, string>> $translations
     * @param list<Price>                          $prices
     *
     * @return array{PriceListData, string} The list and the key of the item
     *
     * @throws InvalidInputException
     */
    public function addItem(string $action, PriceListData $data, string $section, array $translations, array $prices, string $number = '', ?int $position = null): array
    {
        $target = $this->sectionOf($action, $data, $section, '/section');

        if ($data->count() >= self::MAX_ITEMS) {
            throw new InvalidInputException($action, ['/section' => new Message('A price list has at most {count} items.', ['count' => self::MAX_ITEMS])]);
        }
        $item = new Item(Ulid::generate(), $translations, $prices, $number);

        return [$this->replaceSection($action, $data, $target->with(items: self::insert($target->items, $item, $position))), $item->key];
    }

    /**
     * The list with an item replaced and, with a section or a position,
     * moved there; into another section without a position at its end.
     *
     * @throws InvalidInputException
     */
    public function replaceItem(string $action, PriceListData $data, Item $item, ?string $section = null, ?int $position = null): PriceListData
    {
        $from = $this->itemOf($action, $data, $item->key);
        $to = null === $section ? $from : $this->sectionOf($action, $data, $section, '/section');

        if ($to->key === $from->key && null === $position) {
            return $this->replaceSection($action, $data, $from->with(items: array_map(static fn(Item $each): Item => $each->key === $item->key ? $item : $each, $from->items)));
        }

        $data = $this->replaceSection($action, $data, $from->with(items: array_values(array_filter($from->items, static fn(Item $each): bool => $each->key !== $item->key))));
        $to = $data->section($to->key) ?? $to;

        return $this->replaceSection($action, $data, $to->with(items: self::insert($to->items, $item, $position)));
    }

    /**
     * The list without an item.
     *
     * @throws InvalidInputException
     */
    public function removeItem(string $action, PriceListData $data, string $key): PriceListData
    {
        $section = $this->itemOf($action, $data, $key);

        return $this->replaceSection($action, $data, $section->with(items: array_values(array_filter($section->items, static fn(Item $each): bool => $each->key !== $key))));
    }

    /**
     * @throws InvalidInputException
     */
    public function sectionOf(string $action, PriceListData $data, string $key, string $at = '/section'): Section
    {
        return $data->section($key) ?? throw new InvalidInputException($action, [$at => new Message('The price list has no section "{key}".', ['key' => $key])]);
    }

    /**
     * @throws InvalidInputException
     */
    public function item(string $action, PriceListData $data, string $key): Item
    {
        return $data->item($key) ?? throw new InvalidInputException($action, ['/item' => new Message('The price list has no item "{key}".', ['key' => $key])]);
    }

    /**
     * The section that holds the item.
     *
     * @throws InvalidInputException
     */
    public function itemOf(string $action, PriceListData $data, string $key): Section
    {
        return $data->sectionOf($key) ?? throw new InvalidInputException($action, ['/item' => new Message('The price list has no item "{key}".', ['key' => $key])]);
    }

    /**
     * Publishes the draft once it is complete: every language has a
     * title, there is an item, each with a name in every language and a
     * price; with several prices each has a label in every language.
     *
     * @throws InvalidInputException
     * @throws EntityNotFoundException
     */
    public function publish(string $action, string $id): PriceListDetails
    {
        $draft = $this->store->draft($id);

        if (null === $draft) {
            $this->store->details($id);

            throw new InvalidInputException($action, ['/id' => 'The price list has no draft to publish.']);
        }

        $errors = [];
        $languages = array_keys($draft->translations);

        if ([] === $languages) {
            $errors['/translations'] = new Message('needs at least one language with a title.');
        }

        foreach ($draft->translations as $language => $text) {
            if ('' === trim($text['title'] ?? '')) {
                $errors['/translations/' . $language . '/title'] = new Message('must not be empty.');
            }
        }

        if (0 === $draft->count()) {
            $errors['/sections'] = new Message('A price list needs at least one item.');
        }

        foreach ($draft->sections as $s => $section) {
            foreach ($section->items as $i => $item) {
                $at = '/sections/' . $s . '/items/' . $i;
                $name = $item->name($languages[0] ?? '');

                foreach ($languages as $language) {
                    if ('' === trim($item->translations[$language]['name'] ?? '')) {
                        $errors[$at . '/translations/' . $language . '/name'] = new Message('An item of "{section}" needs a name in {language}.', ['section' => $section->title($language), 'language' => $language]);
                    }
                }

                if ([] === $item->prices) {
                    $errors[$at . '/prices'] = new Message('"{name}" needs a price.', ['name' => $name]);
                }

                foreach (\count($item->prices) > 1 ? $item->prices : [] as $p => $price) {
                    foreach ($languages as $language) {
                        if ('' === ($price->labels[$language] ?? '')) {
                            $errors[$at . '/prices/' . $p . '/labels/' . $language] = new Message('With several prices, each price of "{name}" needs a label in {language}, e.g. "250 g".', ['name' => $name, 'language' => $language]);
                        }
                    }
                }
            }
        }

        if ([] !== $errors) {
            throw new InvalidInputException($action, $errors);
        }

        $this->revisions->publish(PriceListStore::TYPE, $id);

        return $this->store->details($id);
    }

    /**
     * Removes the draft. A price list that was never published is gone then.
     *
     * @throws InvalidInputException
     * @throws EntityNotFoundException
     */
    public function discard(string $action, string $id): ?PriceListDetails
    {
        $this->store->details($id);

        if (null === $this->store->draft($id)) {
            throw new InvalidInputException($action, ['/id' => 'The price list has no draft.']);
        }

        $this->revisions->discard(PriceListStore::TYPE, $id);

        return null === $this->store->published($id) ? null : $this->store->details($id);
    }

    /**
     * Deletes the price list with its draft. The versions stay.
     *
     * @throws EntityNotFoundException
     */
    public function delete(string $id): void
    {
        $this->store->details($id);
        $this->revisions->discard(PriceListStore::TYPE, $id);
        $this->revisions->archive(PriceListStore::TYPE, $id);
    }

    /**
     * @template T
     *
     * @param list<T> $list
     * @param T       $value
     *
     * @return list<T>
     */
    private static function insert(array $list, mixed $value, ?int $position): array
    {
        array_splice($list, null === $position ? \count($list) : max(0, min($position, \count($list))), 0, [$value]);

        return $list;
    }

    /**
     * Turns the input into texts by language, each an object or null.
     *
     * @param array<mixed> $input
     *
     * @return array<string, array<mixed>|null>
     *
     * @throws InvalidInputException
     */
    private function byLanguage(string $action, array $input, string $at): array
    {
        if ([] !== $input && array_is_list($input)) {
            throw new InvalidInputException($action, [$at => 'must be an object by language code, e.g. {"de": {…}}.']);
        }

        $errors = [];
        $texts = [];

        foreach ($input as $language => $value) {
            $language = (string) $language;

            if (!$this->languages->has($language)) {
                $errors[$at . '/' . $language] = new Message('The website has no language "{language}".', ['language' => $language]);
            } elseif (null !== $value && (!\is_array($value) || ([] !== $value && array_is_list($value)))) {
                $errors[$at . '/' . $language] = new Message('must be an object or null.');
            } else {
                $texts[$language] = $value;
            }
        }

        if ([] !== $errors) {
            throw new InvalidInputException($action, $errors);
        }

        return $texts;
    }

    /**
     * A trimmed text of the input, else the one before.
     *
     * @param array<mixed>           $value
     * @param array<string, Message> $errors
     */
    private function text(array $value, string $key, string $before, int $length, string $at, array &$errors): string
    {
        if (!\array_key_exists($key, $value)) {
            return $before;
        }

        if (!\is_string($value[$key])) {
            $errors[$at . '/' . $key] = new Message('must be a text.');

            return $before;
        }

        $text = trim($value[$key]);

        if (mb_strlen($text) > $length) {
            $errors[$at . '/' . $key] = new Message('may have at most {count} characters.', ['count' => $length]);
        }

        return $text;
    }
}
