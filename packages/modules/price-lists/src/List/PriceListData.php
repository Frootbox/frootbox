<?php

/*
 * SPDX-License-Identifier: MIT
 */

declare(strict_types=1);

namespace Frootbox\PriceLists\List;

/**
 * A price list as its draft or published version holds it (decision 0368):
 * texts by language, the currency and the sections in their order.
 */
final readonly class PriceListData
{
    public const array TEXTS = ['title', 'intro', 'note'];

    public const string CURRENCY_PATTERN = '/^[A-Z]{3}$/';

    /**
     * @param array<string, array<string, string>> $translations
     * @param list<Section>                                                    $sections
     */
    public function __construct(
        public array $translations = [],
        public string $currency = 'EUR',
        public array $sections = [],
    ) {}

    public function title(string $language): string
    {
        return Texts::in($this->translations, $language, 'title');
    }

    public function intro(string $language): string
    {
        return Texts::in($this->translations, $language, 'intro');
    }

    public function note(string $language): string
    {
        return Texts::in($this->translations, $language, 'note');
    }

    /**
     * The language whose texts show for a visitor: theirs, else the first.
     */
    public function language(string $language): ?string
    {
        return isset($this->translations[$language]) ? $language : array_key_first($this->translations);
    }

    public function section(string $key): ?Section
    {
        foreach ($this->sections as $section) {
            if ($section->key === $key) {
                return $section;
            }
        }

        return null;
    }

    /**
     * The section that holds an item, null if there is none.
     */
    public function sectionOf(string $item): ?Section
    {
        foreach ($this->sections as $section) {
            foreach ($section->items as $each) {
                if ($each->key === $item) {
                    return $section;
                }
            }
        }

        return null;
    }

    public function item(string $key): ?Item
    {
        foreach ($this->sections as $section) {
            foreach ($section->items as $item) {
                if ($item->key === $key) {
                    return $item;
                }
            }
        }

        return null;
    }

    /**
     * The number of items in all sections.
     */
    public function count(): int
    {
        return array_sum(array_map(static fn(Section $section): int => \count($section->items), $this->sections));
    }

    /**
     * @param array<string, array<string, string>>|null $translations
     * @param list<Section>|null                                                    $sections
     */
    public function with(?array $translations = null, ?string $currency = null, ?array $sections = null): self
    {
        return new self($translations ?? $this->translations, $currency ?? $this->currency, $sections ?? $this->sections);
    }

    /**
     * @param array<mixed> $data
     */
    public static function fromArray(array $data): self
    {
        $translations = Texts::fromArray($data['translations'] ?? null, self::TEXTS);

        return new self(
            $translations,
            \is_string($data['currency'] ?? null) && 1 === preg_match(self::CURRENCY_PATTERN, $data['currency']) ? $data['currency'] : 'EUR',
            array_values(array_map(Section::fromArray(...), array_filter(\is_array($data['sections'] ?? null) ? $data['sections'] : [], \is_array(...)))),
        );
    }

    /**
     * @return array<string, mixed>
     */
    public function toArray(): array
    {
        return [
            'translations' => $this->translations,
            'currency' => $this->currency,
            'sections' => array_map(static fn(Section $section): array => $section->toArray(), $this->sections),
        ];
    }
}
