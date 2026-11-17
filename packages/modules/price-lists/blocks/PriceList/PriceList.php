<?php

/*
 * SPDX-License-Identifier: MIT
 */

declare(strict_types=1);

namespace Frootbox\PriceLists\Blocks;

use Frootbox\Core\Component\BlockContext;
use Frootbox\Core\Component\BlockController;
use Frootbox\Core\Language\Languages;
use Frootbox\PriceLists\List\Item;
use Frootbox\PriceLists\List\Price;
use Frootbox\PriceLists\List\PriceListStore;
use Frootbox\PriceLists\List\Section;
use Frootbox\PriceLists\Website\Amounts;

/**
 * Shows a published price list in the style of a menu (decision 0368).
 */
final readonly class PriceList implements BlockController
{
    public function __construct(
        private PriceListStore $store,
        private Languages $languages,
    ) {}

    public function data(BlockContext $context): array
    {
        $id = \is_string($context->options['list'] ?? null) ? $context->options['list'] : '';
        $list = '' === $id ? null : $this->store->published($id);

        if (null === $list) {
            return ['list' => null];
        }

        $language = $list->language($context->contentLanguage) ?? $context->contentLanguage;
        $currency = $list->currency;

        return [
            'list' => [
                'id' => $id,
                'title' => $list->title($language),
                'intro' => $list->intro($language),
                'note' => $list->note($language),
                'language' => $language,
                'direction' => $this->languages->has($language) ? $this->languages->get($language)->direction->value : 'ltr',
                'sections' => array_values(array_map(static fn(Section $section): array => [
                    'key' => $section->key,
                    'title' => $section->title($language),
                    'text' => $section->text($language),
                    'items' => array_map(static fn(Item $item): array => [
                        'key' => $item->key,
                        'number' => $item->number,
                        'name' => $item->name($language),
                        'text' => $item->text($language),
                        'prices' => array_map(static fn(Price $price): array => [
                            'label' => \count($item->prices) > 1 || '' !== $price->label($language) ? $price->label($language) : '',
                            'amount' => $price->amount,
                            'formatted' => Amounts::format($price->amount, $currency, $language),
                        ], $item->prices),
                    ], $section->items),
                ], array_filter($list->sections, static fn(Section $section): bool => [] !== $section->items))),
            ],
        ];
    }
}
