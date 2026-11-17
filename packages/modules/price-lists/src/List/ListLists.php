<?php

/*
 * SPDX-License-Identifier: MIT
 */

declare(strict_types=1);

namespace Frootbox\PriceLists\List;

use Frootbox\Core\Action\AsQuery;
use Frootbox\Core\Action\Query;
use Frootbox\Core\Action\Schema\Description;
use Frootbox\Core\Language\Languages;

/**
 * @implements Query<list<PriceListSummary>>
 */
#[AsQuery('frootbox/price-lists/list.list', 'Lists the price lists by title, with drafts and published ones')]
final readonly class ListLists implements Query
{
    public function __construct(
        #[Description('Language of the titles; left out for the first language of the website')]
        public ?string $language = null,
    ) {}

    /**
     * @return list<PriceListSummary>
     */
    public function handle(PriceListStore $store, Languages $languages): array
    {
        $language = null !== $this->language && $languages->has($this->language) ? $this->language : $languages->default()->code;
        $items = [];

        foreach ($store->ids() as $id) {
            $details = $store->details($id);
            $data = $details->current();
            $items[] = new PriceListSummary($id, $details->status, $data->title($language), \count($data->sections), $data->count(), array_keys($data->translations));
        }

        usort($items, static fn(PriceListSummary $a, PriceListSummary $b): int => [mb_strtolower($a->title), $a->id] <=> [mb_strtolower($b->title), $b->id]);

        return $items;
    }
}
