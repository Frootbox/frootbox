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
#[AsAction('frootbox/price-lists/list.section-update', 'Changes the texts of a section in the draft of a price list or moves it to another position')]
final readonly class UpdateSection implements Action
{
    /**
     * @param array<mixed>|null $translations
     */
    public function __construct(
        #[Pattern(Ulid::PATTERN)]
        public string $id,
        #[Description('The key of the section')]
        #[Pattern(Ulid::PATTERN)]
        public string $section,
        #[Description('Changes by language: texts left out stay, null removes a language')]
        public ?array $translations = null,
        #[Description('The new position, from 0; left out to keep it')]
        #[Range(min: 0)]
        public ?int $position = null,
    ) {}

    public function handle(PriceListEditor $editor, PriceListStore $store): PriceListDetails
    {
        $action = 'frootbox/price-lists/list.section-update';
        $data = $store->current($this->id);
        $section = $editor->sectionOf($action, $data, $this->section);

        if (null !== $this->translations) {
            $translations = $editor->texts($action, $this->translations, $section->translations, PriceListEditor::SECTION_TEXTS);
            $section = $section->with($translations);
        }

        return $editor->saveDraft($this->id, $editor->replaceSection($action, $data, $section, $this->position));
    }
}
