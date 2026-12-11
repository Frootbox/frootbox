<?php

/*
 * SPDX-License-Identifier: MIT
 */

declare(strict_types=1);

namespace Frootbox\Shop\Cart;

use Frootbox\Shop\Catalog\Product;
use Frootbox\Shop\Catalog\Products;
use Frootbox\Shop\Provider\Lines;
use Frootbox\Shop\Provider\ShopProvider;
use Frootbox\Shop\Shop;
use Frootbox\Shop\ShopSession;
use Frootbox\Shop\Website\ShopChannel;

/**
 * The cart for actions, queries and blocks. A line is a product, for a
 * voucher a product with a value; its key is Lines::key() (decision 0406).
 */
final readonly class Carts
{
    public function __construct(
        private ShopSession $session,
        private Products $products,
        private Shop $shop,
        private ShopChannel $channel,
    ) {}

    /**
     * The product of an id of the mirror or of the provider.
     */
    public function product(string $id): ?Product
    {
        return $this->products->fetchById($id) ?? $this->products->byProviderId($id);
    }

    /**
     * Puts pieces of a product into the cart, adding to those there.
     *
     * @param int|null $amount the value of a voucher in gross cents
     */
    public function add(Product $product, int $quantity, ?int $amount = null): int
    {
        $key = Lines::key($product->providerId, $amount);
        $lines = $this->session->cart();
        $lines[$key] = $product->quantity(($lines[$key] ?? 0) + $quantity);
        $this->session->setCart($lines);

        return $lines[$key];
    }

    /**
     * Sets the pieces of a line; 0 removes it.
     */
    public function set(Product $product, int $quantity, ?int $amount = null): void
    {
        $key = Lines::key($product->providerId, $amount);
        $lines = $this->session->cart();

        if ($quantity <= 0) {
            unset($lines[$key]);
        } else {
            $lines[$key] = $product->quantity($quantity);
        }

        $this->session->setCart($lines);
    }

    public function clear(): void
    {
        $this->session->setCart([]);
    }

    /**
     * The cart with the products of the mirror; with $prices also the
     * quote, for a signed-in customer or, where the shop takes orders of
     * guests, for everyone.
     */
    public function view(bool $prices = true, ?string $shippingMethod = null, ?string $deliveryAddressId = null): CartView
    {
        $lines = $this->session->cart();
        $keys = [];

        foreach (array_keys($lines) as $key) {
            $keys[$key] = Lines::split($key);
        }

        $products = $this->products->byProviderIds(array_values(array_unique(array_map(static fn(array $pair): string => $pair[0], $keys))));
        // A product gone from the catalog leaves the cart.
        $lines = array_filter($lines, static fn(int|string $key): bool => isset($products[$keys[$key][0]]), \ARRAY_FILTER_USE_KEY);
        $signedIn = null !== $this->session->customer();
        $quote = $prices && [] !== $lines && ($signedIn || $this->channel->guestOrders())
            ? $this->shop->forVisitor('frootbox/shop/cart.show', static fn(ShopProvider $provider, ?string $token) => $provider->quote($token, new Lines($lines), $deliveryAddressId, $shippingMethod))
            : null;
        $priced = [];

        foreach ($quote->lines ?? [] as $line) {
            $priced[Lines::key($line->productId, $line->amount)] = $line;
        }

        $view = [];

        foreach ($lines as $key => $quantity) {
            [$providerId, $amount] = $keys[$key];
            $product = $products[$providerId];
            $line = $priced[(string) $key] ?? null;
            $view[] = new CartLine($product->id, $product->providerId, $product->title, $product->sku, $product->slug, $product->media()[0] ?? null, $quantity, $product->minQuantity, $product->quantityStep, $product->orderable, $line?->unit, $line?->total, $line->problems ?? [], $amount, (string) $key);
        }

        return new CartView($view, array_sum($lines), $quote, $signedIn);
    }

    /**
     * Pieces in the cart, without asking the provider.
     */
    public function pieces(): int
    {
        return array_sum($this->session->cart());
    }
}
