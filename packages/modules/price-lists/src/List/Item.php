<?php

/*
 * SPDX-License-Identifier: MIT
 */

declare(strict_types=1);

namespace Frootbox\PriceLists\List;

/**
 * An item of a section (decision 0368): an optional number, a name and a
 * description by language and one to four prices.
 */
final readonly class Item
{
    public const array TEXTS = ['name', 'text'];

    /**
     * @param array<string, array<string, string>> $translations
     * @param list<Price>                                      $prices
     */
    public function __construct(
        public string $key,
        public array $translations = [],
        public array $prices = [],
        /** Shown before the name, e.g. "12" on a menu; empty for none */
        public string $number = '',
    ) {}

    public function name(string $language): string
    {
        return Texts::in($this->translations, $language, 'name');
    }

    public function text(string $language): string
    {
        return Texts::in($this->translations, $language, 'text');
    }

    /**
     * @param array<string, array<string, string>>|null $translations
     * @param list<Price>|null                                      $prices
     */
    public function with(?array $translations = null, ?array $prices = null, ?string $number = null): self
    {
        return new self($this->key, $translations ?? $this->translations, $prices ?? $this->prices, $number ?? $this->number);
    }

    /**
     * @param array<mixed> $data
     */
    public static function fromArray(array $data): self
    {
        $translations = Texts::fromArray($data['translations'] ?? null, self::TEXTS);

        return new self(
            \is_string($data['key'] ?? null) ? $data['key'] : '',
            $translations,
            array_values(array_map(Price::fromArray(...), array_filter(\is_array($data['prices'] ?? null) ? $data['prices'] : [], \is_array(...)))),
            \is_string($data['number'] ?? null) ? $data['number'] : '',
        );
    }

    /**
     * @return array<string, mixed>
     */
    public function toArray(): array
    {
        return [
            'key' => $this->key,
            'number' => $this->number,
            'translations' => $this->translations,
            'prices' => array_map(static fn(Price $price): array => $price->toArray(), $this->prices),
        ];
    }
}
