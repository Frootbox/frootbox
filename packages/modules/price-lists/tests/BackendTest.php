<?php

/*
 * SPDX-License-Identifier: MIT
 */

declare(strict_types=1);

namespace Frootbox\PriceLists\Tests;

use Frootbox\Backend\Tests\Support\BackendTestCase;
use Frootbox\Core\Extension\Extensions;
use Frootbox\PriceLists\Backend\ListHandler;
use Frootbox\PriceLists\Backend\ListsHandler;
use Frootbox\PriceLists\PriceListsExtension;
use PHPUnit\Framework\Attributes\CoversClass;

#[CoversClass(ListsHandler::class)]
#[CoversClass(ListHandler::class)]
#[CoversClass(PriceListsExtension::class)]
final class BackendTest extends BackendTestCase
{
    protected function extensions(): Extensions
    {
        return new Extensions([self::backend(), PriceListsTestCase::package()], 'price-lists-backend');
    }

    protected function config(): array
    {
        return ['languages' => ['de' => ['title' => 'Deutsch'], 'en' => ['title' => 'English']]];
    }

    public function testEditorsBuildAndPublishPriceLists(): void
    {
        $this->createUser('editor@example.org', ['editor']);
        $session = $this->signIn('editor@example.org');

        $lists = $this->html($this->request('GET', '/cms/price-lists', session: $session));
        self::assertStringContainsString('href="/cms/price-lists" aria-current="page"', $lists, 'The sidebar has the screen.');
        self::assertStringContainsString('Noch keine Preislisten', $lists);
        self::assertStringContainsString('<fb-form action="frootbox/price-lists/list.create" next="/cms/price-lists/{id}"', $this->html($this->request('GET', '/cms/price-lists/new', session: $session)));

        $id = $this->id($this->action('frootbox/price-lists/list.create', ['translations' => ['de' => ['title' => 'Kaffee']], 'currency' => 'EUR'], $session));
        $section = $this->action('frootbox/price-lists/list.section-add', ['id' => $id, 'translations' => ['de' => ['title' => 'Bohnen', 'text' => '']]], $session);
        $key = \is_array($section['data'] ?? null) ? $section['data']['key'] ?? null : null;
        self::assertIsString($key, 'The result names the key of the section.');

        // As the dialog sends it: four rows of prices, the empty ones left out.
        $this->action('frootbox/price-lists/list.item-add', ['id' => $id, 'section' => $key, 'number' => '', 'translations' => ['de' => ['name' => 'Hafenmorgen', 'text' => '']], 'prices' => [
            '0' => ['amount' => '9,50', 'labels' => ['de' => '250 g']],
            '1' => ['amount' => '32', 'labels' => ['de' => '1 kg']],
            '2' => ['amount' => '', 'labels' => ['de' => '']],
            '3' => ['amount' => '', 'labels' => ['de' => '']],
        ]], $session);

        $show = $this->html($this->request('GET', '/cms/price-lists/' . $id, session: $session));
        self::assertStringContainsString('<h1 class="fb-heading-1" tabindex="-1" data-fb-focus>Kaffee</h1>', $show);
        self::assertStringContainsString('>Hafenmorgen</span>', $show);
        self::assertStringContainsString('250 g 9,50' . "\u{a0}" . '€ · 1 kg 32,00' . "\u{a0}" . '€', $show, 'The prices of an item in short.');
        self::assertStringContainsString('&quot;prices.1.amount&quot;:&quot;32.00&quot;', $show, 'The prices fill the dialog.');
        self::assertStringContainsString('<fb-form action="frootbox/price-lists/list.publish"', $show);

        $this->action('frootbox/price-lists/list.publish', ['id' => $id], $session);
        self::assertStringContainsString('href="/cms/price-lists/' . $id . '">Kaffee</a>', $this->html($this->request('GET', '/cms/price-lists', session: $session)));

        $english = $this->html($this->request('GET', '/cms/price-lists/' . $id . '?language=en', session: $session));
        self::assertStringContainsString('name="translations.en.title" value="Kaffee"', $english);
    }

    /**
     * @param array<mixed> $answer
     */
    private function id(array $answer): string
    {
        self::assertIsArray($answer['data'] ?? null);
        $id = $answer['data']['id'] ?? null;
        self::assertIsString($id);

        return $id;
    }
}
