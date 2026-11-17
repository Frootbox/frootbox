<?php

/*
 * SPDX-License-Identifier: MIT
 */

declare(strict_types=1);

namespace Frootbox\PriceLists\List;

use Frootbox\Core\Action\Action;
use Frootbox\Core\Action\AsAction;
use Frootbox\Core\Action\Schema\Description;
use Frootbox\Core\Action\Schema\Pattern;
use Frootbox\Core\Action\Schema\Range;
use Frootbox\Database\Ulid;

/**
 * @implements Action<PriceListDetails>
 */
#[AsAction('frootbox/price-lists/list.section-add', 'Adds a section to the draft of a price list, e.g. "Espresso" or "Starters"; the result names its key')]
final readonly class AddSection implements Action
{
    /**
     * @param array<mixed> $translations
     */
    public function __construct(
        #[Pattern(Ulid::PATTERN)]
        public string $id,
        #[Description('Texts by language: {"de": {"title": "Espresso", "text": "Für Siebträger und Kocher"}}; the text may be left out')]
        public array $translations,
        #[Description('Where it goes, from 0; left out for the end')]
        #[Range(min: 0)]
        public ?int $position = null,
    ) {}

    public function handle(PriceListEditor $editor, PriceListStore $store): PriceListDetails
    {
        $action = 'frootbox/price-lists/list.section-add';
        [$data, $key] = $editor->addSection($action, $store->current($this->id), $editor->texts($action, $this->translations, [], PriceListEditor::SECTION_TEXTS), $this->position);

        return $editor->saveDraft($this->id, $data)->withKey($key);
    }
}
