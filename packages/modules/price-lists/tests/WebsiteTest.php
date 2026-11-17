<?php

/*
 * SPDX-License-Identifier: MIT
 */

declare(strict_types=1);

namespace Frootbox\PriceLists\Tests;

use Frootbox\Core\Page\PublishPages;
use Frootbox\PriceLists\Blocks\PriceList;
use Frootbox\PriceLists\List\PublishList;
use Frootbox\PriceLists\List\UpdateItem;
use Frootbox\PriceLists\Website\Amounts;
use PHPUnit\Framework\Attributes\CoversClass;

#[CoversClass(PriceList::class)]
#[CoversClass(Amounts::class)]
final class WebsiteTest extends PriceListsTestCase
{
    public function testShowsTheListAsAMenu(): void
    {
        $list = $this->coffees();
        $page = $this->page('Preise', [['block' => 'frootbox/price-lists/PriceList', 'options' => ['list' => $list['id']]]]);
        $this->runner()->run(new PublishPages([$page]));
        $html = $this->html('/');

        self::assertStringContainsString('<section class="price-lists" id="price-list-' . $list['id'] . '">', $html);
        self::assertMatchesRegularExpression('~<h1 class="price-lists__title">Kaffee</h1>.*<h2 class="price-lists__section-title">Bohnen</h2>~s', $html, 'The sections one rank below the title; the layout of the fixture names no heading of its own.');
        self::assertStringContainsString('<dt class="price-lists__name">Hafenmorgen</dt>', $html);
        self::assertStringContainsString('<span class="price-lists__label">250 g</span> <data class="price-lists__amount" value="9.50">9,50' . "\u{a0}" . '€</data>', $html);
        self::assertStringContainsString('<dt class="price-lists__name"><span class="price-lists__number">7</span> Elbblüte</dt>', $html);
        self::assertStringContainsString('<data class="price-lists__amount" value="10.50">10,50' . "\u{a0}" . '€</data></span></dd>', $html, 'A single price without a label.');
        self::assertStringContainsString('<p class="price-lists__note">Alle Preise inkl. MwSt.</p>', $html);
    }

    public function testShowsThePublishedVersionOnly(): void
    {
        $list = $this->coffees();
        $page = $this->page('Preise', [['block' => 'frootbox/price-lists/PriceList', 'options' => ['list' => $list['id']]]]);
        $this->runner()->run(new PublishPages([$page]));
        $this->runner()->run(new UpdateItem($list['id'], $list['filter'], prices: [['amount' => '11']]));

        self::assertStringContainsString('10,50', $this->html('/'), 'The draft waits.');

        $this->runner()->run(new PublishList($list['id']));
        self::assertStringContainsString('11,00', $this->html('/'));
    }

    public function testFormatsAmountsByLanguage(): void
    {
        self::assertSame("9,50\u{a0}€", Amounts::format('9.50', 'EUR', 'de'));
        self::assertSame('€9.50', Amounts::format('9.50', 'EUR', 'en'));
        self::assertSame("1.234,00\u{a0}CHF", Amounts::format('1234.00', 'CHF', 'de'));
    }
}
