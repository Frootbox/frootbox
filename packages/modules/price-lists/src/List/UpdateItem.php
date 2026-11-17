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
#[AsAction('frootbox/price-lists/list.item-update', 'Changes an item in the draft of a price list or moves it, also into another section; what is left out stays as it is')]
final readonly class UpdateItem implements Action
{
    /**
     * @param array<mixed>|null $translations
     * @param array<mixed>|null $prices
     */
    public function __construct(
        #[Pattern(Ulid::PATTERN)]
        public string $id,
        #[Description('The key of the item')]
        #[Pattern(Ulid::PATTERN)]
        public string $item,
        #[Description('Changes by language: texts left out stay, null removes a language')]
        public ?array $translations = null,
        #[Description('The prices, replacing the ones before: [{"amount": "9.50", "labels": {"de": "250 g"}}]')]
        public ?array $prices = null,
        #[Description('Shown before the name, e.g. "12"; empty for none')]
        #[Length(max: 20)]
        public ?string $number = null,
        #[Description('The key of another section to move it to')]
        #[Pattern(Ulid::PATTERN)]
        public ?string $section = null,
        #[Description('The new position in its section, from 0; left out to keep it, or for the end of another section')]
        #[Range(min: 0)]
        public ?int $position = null,
    ) {}

    public function handle(PriceListEditor $editor, PriceListStore $store): PriceListDetails
    {
        $action = 'frootbox/price-lists/list.item-update';
        $data = $store->current($this->id);
        $item = $editor->item($action, $data, $this->item);
        $translations = null === $this->translations ? null : $editor->texts($action, $this->translations, $item->translations, PriceListEditor::ITEM_TEXTS);
        $item = $item->with(
            $translations,
            null === $this->prices ? null : $editor->prices($action, $this->prices, $item->prices),
            null === $this->number ? null : $editor->number($action, $this->number),
        );

        return $editor->saveDraft($this->id, $editor->replaceItem($action, $data, $item, $this->section, $this->position));
    }
}
