<?php

/*
 * SPDX-License-Identifier: MIT
 */

declare(strict_types=1);

namespace Frootbox\Shop\Provider;

/**
 * A customer without an account who orders once (decision 0406): name,
 * email and the billing address, no password.
 */
final readonly class Guest
{
    /**
     * @param string|null $salutation "mr", "ms" or "diverse"
     * @param string      $country    ISO 3166-1 alpha-2
     */
    public function __construct(
        public string $lastName,
        public string $email,
        public string $street,
        public string $postalCode,
        public string $city,
        public ?string $firstName = null,
        public ?string $salutation = null,
        public ?string $company = null,
        public ?string $addition = null,
        public string $country = 'DE',
        public ?string $phone = null,
    ) {}

    public function name(): string
    {
        return trim(($this->firstName ?? '') . ' ' . $this->lastName);
    }

    public function address(): PostalAddress
    {
        return new PostalAddress($this->name(), $this->company, $this->addition, $this->street, $this->postalCode, $this->city, $this->country);
    }
}
