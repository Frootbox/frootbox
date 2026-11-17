<?php

/*
 * SPDX-License-Identifier: MIT
 */

declare(strict_types=1);

namespace Frootbox\PriceLists\List;

use Frootbox\Core\Action\AsQuery;
use Frootbox\Core\Action\Query;
use Frootbox\Core\Language\Languages;

/**
 * @implements Query<list<array{value: string, label: string}>>
 */
#[AsQuery('frootbox/price-lists/list.choices', 'The published price lists as choices for the block "Price list"', permission: 'frootbox/price-lists/list.list')]
final readonly class ListChoices implements Query
{
    /**
     * @return list<array{value: string, label: string}>
     */
    public function handle(PriceListStore $store, Languages $languages): array
    {
        $language = $languages->default()->code;
        $choices = [];

        foreach ($store->ids() as $id) {
            $published = $store->published($id);

            if (null !== $published) {
                $title = $published->title($language);
                $choices[] = ['value' => $id, 'label' => '' === $title ? $id : $title];
            }
        }

        usort($choices, static fn(array $a, array $b): int => mb_strtolower($a['label']) <=> mb_strtolower($b['label']));

        return $choices;
    }
}
