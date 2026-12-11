<?php

/*
 * SPDX-License-Identifier: MIT
 */

declare(strict_types=1);

namespace Frootbox\Shop\Order;

use Frootbox\Database\EntityNotFoundException;
use Frootbox\Shop\ShopSession;

/**
 * Who may see or complete the payment of an order (decision 0406): a
 * signed-in customer their own, which the provider checks, a guest only
 * the one of the order they are paying for from this session.
 */
final class Payments
{
    public static function allow(ShopSession $session, string $order): void
    {
        $session->require();

        if (null === $session->customer() && ($session->pendingPayment()['order'] ?? null) !== $order) {
            throw EntityNotFoundException::for('shop', $order);
        }
    }
}
