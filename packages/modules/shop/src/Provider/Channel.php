<?php

/*
 * SPDX-License-Identifier: MIT
 */

declare(strict_types=1);

namespace Frootbox\Shop\Provider;

/**
 * The shop of the website at the provider.
 */
final readonly class Channel
{
    /**
     * @param list<Choice>    $paymentMethods
     * @param list<LegalText> $legal
     * @param bool            $grossFirst     Whether prices show gross first; B2B shops show net
     * @param bool            $catalogPublic  Whether visitors see the catalog without signing in
     * @param int|null        $minimumNet     Net value of goods an order must reach, in cents
     * @param bool            $pricesPublic   Whether guests see prices, the ones for everyone (decision 0371)
     * @param bool            $guestOrders    Whether guests order without an account, with name, email and billing address (decision 0406)
     */
    public function __construct(
        public string $name,
        public string $currency,
        public bool $grossFirst = false,
        public bool $catalogPublic = true,
        public array $paymentMethods = [],
        public ?int $minimumNet = null,
        public array $legal = [],
        public bool $pricesPublic = false,
        public bool $guestOrders = false,
    ) {}
}
