<?php

/*
 * SPDX-License-Identifier: MIT
 */

declare(strict_types=1);

namespace Frootbox\PriceLists\List;

/**
 * A price list for editors: its draft and its published version.
 */
final readonly class PriceListDetails
{
    public function __construct(
        public string $id,
        public PriceListStatus $status,
        public ?int $version,
        public ?PriceListData $draft,
        public ?PriceListData $published,
        /** The key of the section or item the action added, for the next steps */
        public ?string $key = null,
    ) {}

    /**
     * The draft, else the published version.
     */
    public function current(): PriceListData
    {
        return $this->draft ?? $this->published ?? new PriceListData();
    }

    public function withKey(string $key): self
    {
        return new self($this->id, $this->status, $this->version, $this->draft, $this->published, $key);
    }
}
