<?php

/*
 * SPDX-License-Identifier: MIT
 */

declare(strict_types=1);

namespace Frootbox\PriceLists\List;

use Frootbox\Core\Action\AsQuery;
use Frootbox\Core\Action\Query;
use Frootbox\Core\Action\Schema\Pattern;
use Frootbox\Database\Ulid;

/**
 * @implements Query<PriceListDetails>
 */
#[AsQuery('frootbox/price-lists/list.show', 'Returns a price list with its draft and its published version')]
final readonly class ShowList implements Query
{
    public function __construct(
        #[Pattern(Ulid::PATTERN)]
        public string $id,
    ) {}

    public function handle(PriceListStore $store): PriceListDetails
    {
        return $store->details($this->id);
    }
}
