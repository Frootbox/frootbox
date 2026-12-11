<?php

/*
 * SPDX-License-Identifier: MIT
 */

declare(strict_types=1);

namespace Frootbox\Shop\Provider;

/**
 * The customer came back from the provider of the payment, but the
 * payment is not done: cancelled, declined or still pending there.
 */
final class PaymentNotCompleted extends ShopException
{
    public function __construct(public readonly ?Payment $payment = null, string $message = 'The payment is not completed.')
    {
        parent::__construct($message);
    }
}
