<?php

/*
 * SPDX-License-Identifier: MIT
 */

declare(strict_types=1);

namespace Frootbox\News\Article;

/**
 * An article as editors see it on the website (decision 0412): its
 * draft in front of the published version.
 */
final readonly class ShownArticle
{
    /**
     * @param bool $draft  Whether the data is a draft, new or with changes to the published version
     * @param bool $online Whether visitors see a version of it
     */
    public function __construct(
        public string $id,
        public ArticleData $data,
        public bool $draft,
        public bool $online,
    ) {}
}
