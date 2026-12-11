<?php

/*
 * SPDX-License-Identifier: MIT
 */

declare(strict_types=1);

namespace Frootbox\Shop\Provider;

/**
 * A product that is a voucher (decision 0406): the customer chooses its
 * value, from tiers or freely between a minimum and a maximum, all in
 * gross cents. The value is the amount of the line.
 */
final readonly class VoucherOffer
{
    /**
     * @param list<int> $amounts the tiers to choose from, may be empty
     * @param bool      $free    whether any amount between min and max goes
     */
    public function __construct(
        public array $amounts = [],
        public bool $free = false,
        public ?int $min = null,
        public ?int $max = null,
    ) {}

    /**
     * @param array<mixed> $data as toArray() gives it
     */
    public static function fromArray(array $data): self
    {
        $amounts = [];

        foreach (\is_array($data['amounts'] ?? null) ? $data['amounts'] : [] as $amount) {
            if (\is_int($amount) && $amount > 0) {
                $amounts[] = $amount;
            }
        }

        return new self($amounts, true === ($data['free'] ?? false), \is_int($data['min'] ?? null) ? $data['min'] : null, \is_int($data['max'] ?? null) ? $data['max'] : null);
    }

    /**
     * @return array{amounts: list<int>, free: bool, min: int|null, max: int|null}
     */
    public function toArray(): array
    {
        return ['amounts' => $this->amounts, 'free' => $this->free, 'min' => $this->min, 'max' => $this->max];
    }

    public function allows(int $amount): bool
    {
        if ($amount <= 0) {
            return false;
        }

        if (\in_array($amount, $this->amounts, true)) {
            return true;
        }

        return $this->free && (null === $this->min || $amount >= $this->min) && (null === $this->max || $amount <= $this->max);
    }

    /**
     * The amount to offer first: the first tier, else the minimum.
     */
    public function suggested(): ?int
    {
        return $this->amounts[0] ?? $this->min;
    }
}
