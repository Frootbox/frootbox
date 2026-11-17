<?php

/*
 * SPDX-License-Identifier: MIT
 */

declare(strict_types=1);

namespace Frootbox\PriceLists\List;

/**
 * One price of an item (decision 0368): an amount with at most two places,
 * kept as text such as "9.50", and a label by language, e.g. "250 g".
 */
final readonly class Price
{
    public const string AMOUNT_PATTERN = '/^\d{1,7}\.\d{2}$/';

    /**
     * @param array<string, string> $labels By language
     */
    public function __construct(
        public string $amount,
        public array $labels = [],
    ) {}

    public function label(string $language): string
    {
        return $this->labels[$language] ?? (array_values($this->labels)[0] ?? '');
    }

    /**
     * @param array<mixed> $data
     */
    public static function fromArray(array $data): self
    {
        $amount = \is_string($data['amount'] ?? null) && 1 === preg_match(self::AMOUNT_PATTERN, $data['amount']) ? $data['amount'] : '0.00';
        $labels = [];

        foreach (\is_array($data['labels'] ?? null) ? $data['labels'] : [] as $language => $label) {
            if (\is_string($label)) {
                $labels[(string) $language] = $label;
            }
        }

        return new self($amount, $labels);
    }

    /**
     * @return array{amount: string, labels: array<string, string>}
     */
    public function toArray(): array
    {
        return ['amount' => $this->amount, 'labels' => $this->labels];
    }
}
