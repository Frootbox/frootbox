<?php

/*
 * SPDX-License-Identifier: MIT
 */

declare(strict_types=1);

namespace Frootbox\News\Blocks;

use Frootbox\Core\Category\ObjectCategories;
use Frootbox\Core\Component\BlockContext;
use Frootbox\Core\Component\BlockController;
use Frootbox\Core\ObjectField\MarkedObjects;
use Frootbox\Core\Page\EditMode;
use Frootbox\Core\Plugin\CategoryPages;
use Frootbox\Core\Plugin\Space;
use Frootbox\Core\Tag\ObjectTags;
use Frootbox\Core\Url\Urls;
use Frootbox\News\Article\ArticleRendering;
use Frootbox\News\Article\ArticleStore;
use Frootbox\News\Article\ArticleView;
use Frootbox\News\Article\PublishedArticles;
use Frootbox\News\Article\ShownArticles;
use Frootbox\News\Feed\Feed;

/**
 * The view of the news at plugin() (decision 0232): the articles of the
 * space of the page, page by page, by category, tag (decision 0239) and
 * year. Below the page
 * each article has its address, there the view shows the article.
 * While drafts are shown, the list holds the drafts as well and the
 * editor bar publishes them with the page (decision 0412).
 */
final readonly class ArticleList implements BlockController
{
    public function __construct(
        private PublishedArticles $articles,
        private ObjectCategories $categories,
        private ObjectTags $tags,
        private ArticleRendering $rendering,
        private Urls $urls,
        private Feed $feed,
        private CategoryPages $pages,
        private EditMode $mode,
        private MarkedObjects $marked,
        private ShownArticles $shown,
    ) {}

    public function data(BlockContext $context): array
    {
        $language = $context->contentLanguage;
        $base = null === $context->target ? '' : $this->urls->href($context->target, $context->language) ?? '';
        $subpage = $context->subpage;
        $spaces = [$context->plugin->space ?? Space::DEFAULT];
        $source = $this->mode->active() ? $this->shown : $this->articles;

        if (null !== $subpage && ArticleStore::TYPE === $subpage->target->type) {
            $article = $source->find($subpage->target->id, $language);

            if (null !== $article) {
                $this->mark([$article]);

                return ['article' => $this->withLinks($this->rendering->detail($article, $context->language), $base, $context), 'back' => $base];
            }
        }

        // A category counts with all below it (decision 0233); on the page of a category it is that one (decision 0243).
        $own = $this->pages->current($context);
        $slug = null === $own ? self::text($context->query('category')) : null;
        [$category, $chosen] = $own ?? (null === $slug ? null : $this->categories->bySlug(ArticleStore::TYPE, $language, $slug)) ?? [null, null];
        $here = null === $own || null === $context->subpage ? $base : $this->urls->href($context->subpage->target, $context->language) ?? $base;
        // Like a category, an unknown tag filters nothing.
        $tagSlug = self::text($context->query('tag'));
        $tag = null === $tagSlug ? null : $this->tags->bySlug($language, $tagSlug);
        $shown = null === $tag ? null : $this->tags->visible([$tag], $language)[0] ?? null;
        $year = $context->query('year');
        $year = null !== $year && 1 === preg_match('/^[12][0-9]{3}$/', $year) ? (int) $year : null;
        $perPage = max(1, min(50, is_numeric($context->options['perPage'] ?? null) ? (int) $context->options['perPage'] : 10));
        $total = $source->count($language, $chosen, $year, $spaces, $tag?->id);
        $pages = max(1, (int) ceil($total / $perPage));
        $page = min($pages, max(1, (int) ($context->query('page') ?? 1)));
        $filter = array_filter(['category' => null === $own ? $category?->slug($language) : null, 'tag' => $shown['slug'] ?? null, 'year' => null === $year ? null : (string) $year], static fn(?string $value): bool => null !== $value);
        $link = static fn(array $query): string => $here . ([] === $query ? '' : '?' . http_build_query($query));
        $images = false !== ($context->options['images'] ?? true);

        $filters = [];

        if (false !== ($context->options['categories'] ?? true)) {
            foreach ($this->categories->tree(ArticleStore::TYPE, ArticleStore::CATEGORIES) as $item) {
                $itemSlug = $item->slug($language);
                $title = $item->title($language);

                if (null !== $itemSlug && null !== $title) {
                    $filters[] = ['title' => $title, 'href' => $this->pages->href($context, $item->id) ?? $base . '?' . http_build_query(['category' => $itemSlug]), 'current' => $item->id === $category?->id, 'depth' => $item->depth];
                }
            }
        }

        $articles = $source->list($language, $chosen, $year, $perPage, ($page - 1) * $perPage, $spaces, $tag?->id);
        $this->mark($articles);

        return [
            'articles' => array_map(fn(ArticleView $article): array => $this->withLinks($this->rendering->teaser($article, $context->language, $images), $base, $context), $articles),
            'filters' => [] === $filters ? [] : [['title' => null, 'href' => $base, 'current' => null === $category], ...$filters],
            'category' => null === $own ? null : ['title' => $own[0]->titleIn([$language]), 'description' => $own[0]->description($language)],
            'filtered' => [] !== $filter,
            'tag' => null === $shown ? null : ['label' => $shown['label'], 'all' => $link(array_diff_key($filter, ['tag' => true]))],
            'pagination' => [
                'page' => $page,
                'pages' => $pages,
                'previous' => $page > 1 ? $link([...$filter, ...($page > 2 ? ['page' => $page - 1] : [])]) : null,
                'next' => $page < $pages ? $link([...$filter, 'page' => $page + 1]) : null,
            ],
            'feed' => null === $context->target ? null : $this->feed->url($context->target->id, $context->language),
        ];
    }

    /**
     * The categories and tags of an article link to the list filtered by
     * them, a category to its page if it has one (decision 0243).
     *
     * @param array<string, mixed> $article
     *
     * @return array<string, mixed>
     */
    private function withLinks(array $article, string $base, BlockContext $context): array
    {
        $categories = [];

        foreach (\is_array($article['categories'] ?? null) ? $article['categories'] : [] as $category) {
            if (\is_array($category) && \is_string($category['slug'] ?? null)) {
                $id = \is_string($category['id'] ?? null) ? $category['id'] : null;
                $categories[] = [...$category, 'href' => (null === $id ? null : $this->pages->href($context, $id)) ?? $base . '?' . http_build_query(['category' => $category['slug']])];
            }
        }

        $tags = [];

        foreach (\is_array($article['tags'] ?? null) ? $article['tags'] : [] as $tag) {
            if (\is_array($tag) && \is_string($tag['slug'] ?? null)) {
                $tags[] = [...$tag, 'href' => $base . '?' . http_build_query(['tag' => $tag['slug']])];
            }
        }

        return ['categories' => $categories, 'tags' => $tags] + $article;
    }

    /**
     * The drafts the page shows, so the editor bar publishes and
     * discards them with the page (decisions 0241, 0412).
     *
     * @param list<ArticleView> $articles
     */
    private function mark(array $articles): void
    {
        if (!$this->mode->active()) {
            return;
        }

        foreach ($articles as $article) {
            if ($article->draft && !$this->marked->has(ArticleStore::TYPE, $article->id)) {
                $this->marked->add(ArticleStore::TYPE, $article->id, 'News', $article->title, true);
            }
        }
    }

    private static function text(?string $value): ?string
    {
        return null === $value || '' === trim($value) ? null : trim($value);
    }
}
