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
use Frootbox\Database\Ulid;

/**
 * @implements Action<PriceListDetails>
 */
#[AsAction('frootbox/price-lists/list.create', 'Creates a price list as a draft; add sections with frootbox/price-lists/list.section-add and items with frootbox/price-lists/list.item-add, then frootbox/price-lists/list.publish puts it online')]
final readonly class CreateList implements Action
{
    /**
     * @param array<mixed> $translations
     */
    public function __construct(
        #[Description('Texts by language: {"de": {"title": "Unsere Kaffees", "intro": "Frisch geröstet", "note": "Alle Preise inkl. MwSt."}}; intro and note may be left out')]
        public array $translations,
        #[Description('The currency of all prices, e.g. "EUR" or "CHF"')]
        #[Length(min: 3, max: 3)]
        public string $currency = 'EUR',
    ) {}

    public function handle(PriceListEditor $editor): PriceListDetails
    {
        $action = 'frootbox/price-lists/list.create';

        return $editor->saveDraft(Ulid::generate(), new PriceListData(
            $editor->texts($action, $this->translations, [], PriceListEditor::LIST_TEXTS),
            $editor->currency($action, $this->currency),
        ));
    }
}
