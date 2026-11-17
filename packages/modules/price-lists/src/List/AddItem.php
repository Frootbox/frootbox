<?php

/*
 * SPDX-License-Identifier: MIT
 */

declare(strict_types=1);

namespace Frootbox\PriceLists\List;

use Frootbox\Core\Action\Action;
use Frootbox\Core\Action\AsAction;
use Frootbox\Core\Action\Schema\Description;
use Frootbox\Core\Action\Schema\Length;
use Frootbox\Core\Action\Schema\Pattern;
use Frootbox\Core\Action\Schema\Range;
use Frootbox\Database\Ulid;

/**
 * @implements Action<PriceListDetails>
 */
#[AsAction('frootbox/price-lists/list.item-add', 'Adds an item with its prices to a section in the draft of a price list; the result names its key')]
final readonly class AddItem implements Action
{
    /**
     * @param array<mixed> $translations
     * @param array<mixed> $prices
     */
    public function __construct(
        #[Pattern(Ulid::PATTERN)]
        public string $id,
        #[Description('The key of the section')]
        #[Pattern(Ulid::PATTERN)]
        public string $section,
        #[Description('Texts by language: {"de": {"name": "Hafenmorgen", "text": "Nussig, Schokolade"}}; the text may be left out')]
        public array $translations,
        #[Description('One to four prices: [{"amount": "9.50", "labels": {"de": "250 g"}}, {"amount": 32, "labels": {"de": "1 kg"}}]; a single price needs no label')]
        public array $prices = [],
        #[Description('Shown before the name, e.g. "12" on a menu')]
        #[Length(max: 20)]
        public string $number = '',
        #[Description('Where it goes in the section, from 0; left out for the end')]
        #[Range(min: 0)]
        public ?int $position = null,
    ) {}

    public function handle(PriceListEditor $editor, PriceListStore $store): PriceListDetails
    {
        $action = 'frootbox/price-lists/list.item-add';
        [$data, $key] = $editor->addItem(
            $action,
            $store->current($this->id),
            $this->section,
            $editor->texts($action, $this->translations, [], PriceListEditor::ITEM_TEXTS),
            $editor->prices($action, $this->prices),
            $editor->number($action, $this->number),
            $this->position,
        );

        return $editor->saveDraft($this->id, $data)->withKey($key);
    }
}
