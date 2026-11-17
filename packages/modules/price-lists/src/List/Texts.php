<?php

/*
 * SPDX-License-Identifier: MIT
 */

declare(strict_types=1);

namespace Frootbox\PriceLists\List;

use Frootbox\Core\Language\Languages;

/**
 * Texts by language as plain strings, e.g. {"de": {"title": "Kaffee"}}.
 * The texts of lists, sections and items are kept this way (decision 0368).
 */
final class Texts
{
    /**
     * Values by language in the order of the languages of the website.
     *
     * @template T
     *
     * @param array<string, T> $values
     *
     * @return array<string, T>
     */
    public static function sorted(Languages $languages, array $values): array
    {
        $sorted = [];

        foreach ($languages->sort($values) as $language => $value) {
            $sorted[(string) $language] = $value;
        }

        return $sorted;
    }

    /**
     * Reads the texts of the given keys by language, empty for missing ones.
     *
     * @param list<string> $keys
     *
     * @return array<string, array<string, string>>
     */
    public static function fromArray(mixed $data, array $keys): array
    {
        $texts = [];

        foreach (\is_array($data) ? $data : [] as $language => $text) {
            if (!\is_array($text)) {
                continue;
            }

            foreach ($keys as $key) {
                $texts[(string) $language][$key] = \is_string($text[$key] ?? null) ? $text[$key] : '';
            }
        }

        return $texts;
    }

    /**
     * A text in a language, else in the first one there is.
     *
     * @param array<string, array<string, string>> $texts
     */
    public static function in(array $texts, string $language, string $key): string
    {
        return $texts[$language][$key] ?? (array_values($texts)[0][$key] ?? '');
    }
}
