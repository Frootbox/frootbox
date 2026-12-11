<?php

/*
 * SPDX-License-Identifier: MIT
 */

declare(strict_types=1);

namespace Frootbox\Shop\Order;

use Frootbox\Core\Action\AsQuery;
use Frootbox\Core\Action\Query;
use Frootbox\Core\Action\Schema\Length;
use Frootbox\Shop\Provider\Payment;
use Frootbox\Shop\Provider\ShopProvider;
use Frootbox\Shop\Shop;
use Frootbox\Shop\ShopSession;

/**
 * @implements Query<Payment>
 */
#[AsQuery('frootbox/shop/payment.show', 'The payment of an order of the signed-in customer, or of the order the guest is paying for; with the address to pay at while it is pending', public: true)]
final readonly class ShowPayment implements Query
{
    public const string NAME = 'frootbox/shop/payment.show';

    public function __construct(
        #[Length(min: 1, max: 100)]
        public string $order,
    ) {}

    public function handle(Shop $shop, ShopSession $session): Payment
    {
        Payments::allow($session, $this->order);

        return $shop->forVisitor(self::NAME, fn(ShopProvider $provider, ?string $token): Payment => $provider->payment($token, $this->order));
    }
}
