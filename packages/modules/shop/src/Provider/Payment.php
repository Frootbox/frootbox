<?php

/*
 * SPDX-License-Identifier: MIT
 */

declare(strict_types=1);

namespace Frootbox\Shop\Provider;

/**
 * The payment of an order (decision 0406). An online payment that is
 * still pending carries the address the customer goes to; a method paid
 * later, such as bank transfer, the instructions to show and to mail.
 */
final readonly class Payment
{
    public function __construct(
        public string $method,
        public PaymentStatus $status,
        public ?string $redirectUrl = null,
        public ?string $instructions = null,
        public ?string $reference = null,
    ) {}

    public function paid(): bool
    {
        return PaymentStatus::Paid === $this->status;
    }
}
