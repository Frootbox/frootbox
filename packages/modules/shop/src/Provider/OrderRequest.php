<?php

/*
 * SPDX-License-Identifier: MIT
 */

declare(strict_types=1);

namespace Frootbox\Shop\Provider;

/**
 * An order as the customer placed it.
 */
final readonly class OrderRequest
{
    /**
     * @param int                                       $expectedGross The total gross the customer saw, in cents
     * @param list<array{key: string, version: string}> $consents
     * @param Guest|null                                $customer      The guest who orders, without a token (decision 0406)
     * @param string|null                               $returnUrl     Where the provider of an online payment sends the customer afterwards
     * @param string|null                               $cancelUrl     Where the customer goes when giving up the payment
     */
    public function __construct(
        public Lines $lines,
        public string $shippingMethod,
        public string $paymentMethod,
        public int $expectedGross,
        public ?string $deliveryAddressId = null,
        public ?string $reference = null,
        public ?string $comment = null,
        public array $consents = [],
        public ?Guest $customer = null,
        public ?string $returnUrl = null,
        public ?string $cancelUrl = null,
    ) {}
}
