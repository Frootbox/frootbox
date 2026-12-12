<?php

/*
 * SPDX-License-Identifier: MIT
 */

declare(strict_types=1);

namespace Frootbox\News\Article;

use Frootbox\Core\Category\Categories;
use Frootbox\Core\Category\Category;
use Frootbox\Core\Tag\Tag;
use Frootbox\Core\Tag\Tags;

/**
 * The articles as editors see them while drafts are shown (decision
 * 0412), the counterpart of PublishedArticles: the drafts in front of
 * the published versions, read from revisions and filtered in PHP, so
 * the list, the filters and the pages work the same. Categories and
 * tags come from the data, a draft has no links in the tables yet.
 */
final readonly class ShownArticles
{
    public function __construct(
        private ArticleStore $store,
        private Categories $categories,
        private Tags $tags,
    ) {}

    /**
     * @param list<string>|null $categories
     * @param list<string>|null $spaces
     *
     * @return list<ArticleView>
     */
    public function list(string $language, ?array $categories = null, ?int $year = null, int $limit = 10, int $offset = 0, ?array $spaces = null, ?string $tag = null): array
    {
        return \array_slice($this->views($language, $categories, $year, $spaces, $tag), max(0, $offset), max(1, $limit));
    }

    /**
     * @param list<string>|null $categories
     * @param list<string>|null $spaces
     */
    public function count(string $language, ?array $categories = null, ?int $year = null, ?array $spaces = null, ?string $tag = null): int
    {
        return \count($this->views($language, $categories, $year, $spaces, $tag));
    }

    /**
     * The years with articles, newest first.
     *
     * @param list<string>|null $categories
     * @param list<string>|null $spaces
     *
     * @return list<int>
     */
    public function years(string $language, ?array $categories = null, ?array $spaces = null, ?string $tag = null): array
    {
        $years = [];

        foreach ($this->views($language, $categories, null, $spaces, $tag) as $view) {
            $years[(int) $view->date->format('Y')] = true;
        }

        $years = array_keys($years);
        rsort($years);

        return $years;
    }

    public function find(string $id, string $language): ?ArticleView
    {
        $article = $this->store->findShown($id);

        return null === $article || !isset($article->data->translations[$language]) ? null : $this->view($article, $language, $this->categoriesOf([$article]), $this->tagsOf([$article]));
    }

    /**
     * @param list<string>|null $categories
     * @param list<string>|null $spaces
     *
     * @return list<ArticleView>
     */
    private function views(string $language, ?array $categories, ?int $year, ?array $spaces, ?string $tag): array
    {
        $articles = [];

        foreach ($spaces ?? [null] as $space) {
            $articles = [...$articles, ...$this->store->shown($space)];
        }

        $articles = array_values(array_filter($articles, static fn(ShownArticle $article): bool => isset($article->data->translations[$language])
            && (null === $year || (int) $article->data->date->format('Y') === $year)));
        usort($articles, static fn(ShownArticle $a, ShownArticle $b): int => [$b->data->date, $b->id] <=> [$a->data->date, $a->id]);
        $known = $this->categoriesOf($articles);
        $tags = $this->tagsOf($articles);
        $views = [];

        foreach ($articles as $article) {
            $view = $this->view($article, $language, $known, $tags);

            if (null !== $categories && [] === array_intersect($categories, array_map(static fn(Category $category): string => $category->id, $view->categories))) {
                continue;
            }

            if (null !== $tag && !\in_array($tag, array_map(static fn(Tag $item): string => $item->id, $view->tags), true)) {
                continue;
            }

            $views[] = $view;
        }

        return $views;
    }

    /**
     * @param array<string, Category> $categories
     * @param array<string, Tag>      $tags
     */
    private function view(ShownArticle $article, string $language, array $categories, array $tags): ArticleView
    {
        $text = $article->data->translations[$language];

        return new ArticleView(
            $article->id,
            $language,
            $article->data->date,
            $text->title,
            $text->slug,
            $text->teaser,
            $text->text,
            $article->data->image,
            array_values(array_filter(array_map(static fn(string $id): ?Category => $categories[$id] ?? null, $article->data->categories))),
            array_values(array_filter(array_map(static fn(string $id): ?Tag => $tags[$id] ?? null, $article->data->tags))),
            $article->draft,
            $article->online,
        );
    }

    /**
     * @param list<ShownArticle> $articles
     *
     * @return array<string, Category> By id
     */
    private function categoriesOf(array $articles): array
    {
        $ids = array_values(array_unique(array_merge([], ...array_map(static fn(ShownArticle $article): array => $article->data->categories, $articles))));
        $known = [];

        foreach ([] === $ids ? [] : $this->categories->fetch(['where' => ['id' => $ids]]) as $category) {
            $known[$category->id] = $category;
        }

        return $known;
    }

    /**
     * A merged tag counts as the one it went into.
     *
     * @param list<ShownArticle> $articles
     *
     * @return array<string, Tag> By the id in the data
     */
    private function tagsOf(array $articles): array
    {
        $tags = [];

        foreach (array_unique(array_merge([], ...array_map(static fn(ShownArticle $article): array => $article->data->tags, $articles))) as $id) {
            $tag = $this->tags->resolve($id);

            if (null !== $tag) {
                $tags[$id] = $tag;
            }
        }

        return $tags;
    }
}
