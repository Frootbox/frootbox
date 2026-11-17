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
use Frootbox\Database\Ulid;

/**
 * @implements Action<PriceListDetails>
 */
#[AsAction('frootbox/price-lists/list.section-remove', 'Removes a section with its items from the draft of a price list')]
final readonly class RemoveSection implements Action
{
    public function __construct(
        #[Pattern(Ulid::PATTERN)]
        public string $id,
        #[Description('The key of the section')]
        #[Pattern(Ulid::PATTERN)]
        public string $section,
    ) {}

    public function handle(PriceListEditor $editor, PriceListStore $store): PriceListDetails
    {
        return $editor->saveDraft($this->id, $editor->removeSection('frootbox/price-lists/list.section-remove', $store->current($this->id), $this->section));
    }
}
