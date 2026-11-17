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
use Frootbox\Database\Ulid;

/**
 * @implements Action<PriceListDetails>
 */
#[AsAction('frootbox/price-lists/list.update', 'Changes the texts or the currency in the draft of a price list; what is left out stays as it is')]
final readonly class UpdateList implements Action
{
    /**
     * @param array<mixed>|null $translations
     */
    public function __construct(
        #[Pattern(Ulid::PATTERN)]
        public string $id,
        #[Description('Changes by language, e.g. {"de": {"note": "Alle Preise inkl. MwSt."}, "en": null}: texts left out stay, null removes a language')]
        public ?array $translations = null,
        #[Description('The currency of all prices, e.g. "EUR" or "CHF"')]
        #[Length(min: 3, max: 3)]
        public ?string $currency = null,
    ) {}

    public function handle(PriceListEditor $editor, PriceListStore $store): PriceListDetails
    {
        $action = 'frootbox/price-lists/list.update';
        $current = $store->current($this->id);

        return $editor->saveDraft($this->id, $current->with(
            null === $this->translations ? null : $editor->texts($action, $this->translations, $current->translations, PriceListEditor::LIST_TEXTS),
            null === $this->currency ? null : $editor->currency($action, $this->currency),
        ));
    }
}
