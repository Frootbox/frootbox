<?php

/*
 * SPDX-License-Identifier: MIT
 */

declare(strict_types=1);

namespace Frootbox\Shop\Catalog;

use DateTimeImmutable;
use Frootbox\Database\Entity;
use Frootbox\Shop\Provider\Stock;
use Frootbox\Shop\Provider\VoucherOffer;

/**
 * A product in the mirror of the catalog (decision 0311). Kept by the
 * sync; changes in the backend do not last.
 */
final readonly class Product extends Entity
{
    /**
     * @param array<mixed>|null $description rich text of the standard schema
     * @param array<mixed>      $images      ids of media
     * @param array<mixed>|null $voucher     the values of a voucher to choose from (decision 0406)
     */
    public function __construct(
        public string $id,
        public string $providerId,
        public string $sku,
        public ?string $gtin,
        public string $slug,
        public string $title,
        public ?string $shortDescription,
        public ?array $description,
        public array $images,
        public string $stock,
        public bool $orderable,
        public ?string $deliveryTime,
        public string $unit,
        public int $minQuantity,
        public int $quantityStep,
        /** The run of a sync of the whole catalog that saw it last */
        public ?string $syncedIn = null,
        public ?array $voucher = null,
        public ?DateTimeImmutable $createdAt = null,
        public ?DateTimeImmutable $updatedAt = null,
    ) {}

    /**
     * The values to choose from when the product is a voucher.
     */
    public function voucher(): ?VoucherOffer
    {
        return null === $this->voucher ? null : VoucherOffer::fromArray($this->voucher);
    }

    public function stock(): Stock
    {
        return Stock::tryFrom($this->stock) ?? Stock::Unknown;
    }

    /**
     * @return list<string>
     */
    public function media(): array
    {
        return array_values(array_filter($this->images, is_string(...)));
    }

    /**
     * The quantity a customer may order nearest to $wanted: at least the
     * minimum, a multiple of the step.
     */
    public function quantity(int $wanted): int
    {
        $step = max(1, $this->quantityStep);
        $quantity = max($this->minQuantity, $wanted);

        return (int) (ceil($quantity / $step) * $step);
    }
}
