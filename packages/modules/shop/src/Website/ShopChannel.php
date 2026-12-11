<?php

/*
 * SPDX-License-Identifier: MIT
 */

declare(strict_types=1);

namespace Frootbox\Shop\Website;

use Frootbox\Core\Action\ActionException;
use Frootbox\Core\ProjectPaths;
use Frootbox\Shop\Provider\Channel;
use Frootbox\Shop\Provider\Choice;
use Frootbox\Shop\Provider\LegalText;
use Frootbox\Shop\Provider\Providers;
use Frootbox\Shop\Provider\ShopProvider;
use Frootbox\Shop\Shop;

/**
 * The settings of the shop for the pages of the catalog (decision 0371):
 * whether guests see prices and whether gross comes first. Kept for some
 * minutes in var/cache/frootbox-shop/, so a page of the catalog does not
 * ask the provider each time. Checkout and order ask the provider anew.
 */
final readonly class ShopChannel
{
    public const int SECONDS = 300;

    public function __construct(
        private Shop $shop,
        private Providers $providers,
        private ProjectPaths $paths,
    ) {}

    /**
     * The channel; null while the shop does not answer.
     */
    public function get(?int $now = null): ?Channel
    {
        $provider = $this->providers->active();

        if (null === $provider) {
            return null;
        }

        $file = $this->paths->var('cache/frootbox-shop/channel-' . hash('sha256', $provider::class));
        $now ??= time();

        if (is_file($file) && $now - (int) filemtime($file) <= self::SECONDS) {
            $stored = @unserialize((string) file_get_contents($file), ['allowed_classes' => [Channel::class, Choice::class, LegalText::class]]);

            if ($stored instanceof Channel) {
                return $stored;
            }
        }

        try {
            $channel = $this->shop->call('frootbox/shop/cart.show', static fn(ShopProvider $provider): Channel => $provider->channel());
        } catch (ActionException) {
            return null;
        }

        if (!is_dir(\dirname($file))) {
            @mkdir(\dirname($file), 0o775, true);
        }

        $temporary = $file . '.' . bin2hex(random_bytes(4));

        if (false !== @file_put_contents($temporary, serialize($channel))) {
            rename($temporary, $file);
        }

        return $channel;
    }

    /**
     * Whether guests see prices.
     */
    public function pricesPublic(): bool
    {
        $channel = $this->get();

        return null !== $channel && $channel->pricesPublic;
    }

    /**
     * Whether guests order without an account (decision 0406).
     */
    public function guestOrders(): bool
    {
        $channel = $this->get();

        return null !== $channel && $channel->guestOrders;
    }

    /**
     * Whether prices show gross first; net while the shop does not answer.
     */
    public function grossFirst(): bool
    {
        $channel = $this->get();

        return null !== $channel && $channel->grossFirst;
    }
}
