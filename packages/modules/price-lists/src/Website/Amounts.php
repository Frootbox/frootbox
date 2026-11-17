<?php

/*
 * SPDX-License-Identifier: MIT
 */

declare(strict_types=1);

namespace Frootbox\PriceLists\Website;

use NumberFormatter;

/**
 * Amounts for visitors in their language, e.g. "9,50 €" in German and
 * "€9.50" in English (decision 0368). Without intl a plain fallback.
 */
final class Amounts
{
    public static function format(string $amount, string $currency, string $language): string
    {
        if (class_exists(NumberFormatter::class)) {
            $formatted = new NumberFormatter($language, NumberFormatter::CURRENCY)->formatCurrency((float) $amount, $currency);

            if (false !== $formatted) {
                return $formatted;
            }
        }

        $english = 'en' === substr($language, 0, 2);
        $number = number_format((float) $amount, 2, $english ? '.' : ',', $english ? ',' : '.');
        $symbol = match ($currency) {
            'EUR' => '€',
            'USD' => '$',
            'GBP' => '£',
            default => $currency,
        };

        return $english ? $symbol . $number : $number . ' ' . $symbol;
    }
}
