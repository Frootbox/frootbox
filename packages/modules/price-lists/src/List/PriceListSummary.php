<?php

/*
 * SPDX-License-Identifier: MIT
 */

declare(strict_types=1);

namespace Frootbox\PriceLists\List;

/**
 * A price list in the list.
 */
final readonly class PriceListSummary
{
    /**
     * @param list<string> $languages
     */
    public function __construct(
        public string $id,
        public PriceListStatus $status,
        public string $title,
        public int $sections,
        public int $items,
        public array $languages,
    ) {}
}
