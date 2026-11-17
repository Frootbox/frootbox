<?php

/*
 * SPDX-License-Identifier: MIT
 */

declare(strict_types=1);

namespace Frootbox\PriceLists\List;

/**
 * A section of a price list (decision 0368): a title and a text by
 * language and its items in their order.
 */
final readonly class Section
{
    public const array TEXTS = ['title', 'text'];

    /**
     * @param array<string, array<string, string>> $translations
     * @param list<Item>                                        $items
     */
    public function __construct(
        public string $key,
        public array $translations = [],
        public array $items = [],
    ) {}

    public function title(string $language): string
    {
        return Texts::in($this->translations, $language, 'title');
    }

    public function text(string $language): string
    {
        return Texts::in($this->translations, $language, 'text');
    }

    /**
     * @param array<string, array<string, string>>|null $translations
     * @param list<Item>|null                                        $items
     */
    public function with(?array $translations = null, ?array $items = null): self
    {
        return new self($this->key, $translations ?? $this->translations, $items ?? $this->items);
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
            array_values(array_map(Item::fromArray(...), array_filter(\is_array($data['items'] ?? null) ? $data['items'] : [], \is_array(...)))),
        );
    }

    /**
     * @return array<string, mixed>
     */
    public function toArray(): array
    {
        return [
            'key' => $this->key,
            'translations' => $this->translations,
            'items' => array_map(static fn(Item $item): array => $item->toArray(), $this->items),
        ];
    }
}
