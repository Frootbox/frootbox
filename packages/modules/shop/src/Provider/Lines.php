<?php

/*
 * SPDX-License-Identifier: MIT
 */

declare(strict_types=1);

namespace Frootbox\Shop\Provider;

/**
 * The lines of a cart: pieces by key of the line. The key is the id of
 * the product at the provider, for a voucher with its value in gross
 * cents behind "@", e.g. "17@5000" (decision 0406).
 */
final readonly class Lines
{
    /**
     * @param array<int|string, int> $quantities ids that look like numbers are int keys in PHP
     */
    public function __construct(public array $quantities) {}

    /**
     * The key of a line.
     */
    public static function key(string $productId, ?int $amount = null): string
    {
        return null === $amount ? $productId : $productId . '@' . $amount;
    }

    /**
     * The id of the product and the amount of a key.
     *
     * @return array{string, int|null}
     */
    public static function split(int|string $key): array
    {
        $key = (string) $key;
        $at = strrpos($key, '@');

        if (false === $at || 1 !== preg_match('/^\d+$/', substr($key, $at + 1))) {
            return [$key, null];
        }

        return [substr($key, 0, $at), (int) substr($key, $at + 1)];
    }

    /**
     * @return list<array{productId: string, quantity: int, amount: int|null}>
     */
    public function toList(): array
    {
        $lines = [];

        foreach ($this->quantities as $key => $quantity) {
            [$productId, $amount] = self::split($key);
            $lines[] = ['productId' => $productId, 'quantity' => $quantity, 'amount' => $amount];
        }

        return $lines;
    }
}
