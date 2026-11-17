<?php

/*
 * SPDX-License-Identifier: MIT
 */

declare(strict_types=1);

namespace Frootbox\PriceLists\List;

use Frootbox\Core\Action\Action;
use Frootbox\Core\Action\AsAction;
use Frootbox\Core\Action\Schema\Pattern;
use Frootbox\Database\Ulid;

/**
 * @implements Action<PriceListDetails|null>
 */
#[AsAction('frootbox/price-lists/list.discard', 'Throws away the draft of a price list; a price list never published is gone then')]
final readonly class DiscardList implements Action
{
    public function __construct(
        #[Pattern(Ulid::PATTERN)]
        public string $id,
    ) {}

    public function handle(PriceListEditor $editor): ?PriceListDetails
    {
        return $editor->discard('frootbox/price-lists/list.discard', $this->id);
    }
}
