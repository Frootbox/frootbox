<?php

/*
 * SPDX-License-Identifier: MIT
 */

declare(strict_types=1);

namespace Frootbox\Shop\Order;

use Frootbox\Core\Action\Action;
use Frootbox\Core\Action\AsAction;
use Frootbox\Core\Action\ConflictException;
use Frootbox\Core\Action\Schema\Length;
use Frootbox\Shop\Provider\Payment;
use Frootbox\Shop\Provider\PaymentNotCompleted;
use Frootbox\Shop\Provider\ShopProvider;
use Frootbox\Shop\Shop;
use Frootbox\Shop\ShopSession;

/**
 * @implements Action<Payment>
 */
#[AsAction('frootbox/shop/payment.complete', 'Completes the online payment of an order after the customer came back from its provider; the same order again gives the same payment', public: true, undoable: false)]
final readonly class CompletePayment implements Action
{
    public const string NAME = 'frootbox/shop/payment.complete';

    public function __construct(
        #[Length(min: 1, max: 100)]
        public string $order,
    ) {}

    public function handle(Shop $shop, ShopSession $session): Payment
    {
        Payments::allow($session, $this->order);

        try {
            $payment = $shop->forVisitor(self::NAME, fn(ShopProvider $provider, ?string $token): Payment => $provider->completePayment($token, $this->order));
        } catch (PaymentNotCompleted) {
            throw new ConflictException('The payment was not completed. You can start it again.');
        }

        if ($payment->paid()) {
            $session->setPendingPayment(null);
        }

        return $payment;
    }
}
