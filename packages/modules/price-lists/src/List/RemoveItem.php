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
#[AsAction('frootbox/price-lists/list.item-remove', 'Removes an item from the draft of a price list')]
final readonly class RemoveItem implements Action
{
    public function __construct(
        #[Pattern(Ulid::PATTERN)]
        public string $id,
        #[Description('The key of the item')]
        #[Pattern(Ulid::PATTERN)]
        public string $item,
    ) {}

    public function handle(PriceListEditor $editor, PriceListStore $store): PriceListDetails
    {
        return $editor->saveDraft($this->id, $editor->removeItem('frootbox/price-lists/list.item-remove', $store->current($this->id), $this->item));
    }
}
