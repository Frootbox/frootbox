<?php

/*
 * SPDX-License-Identifier: MIT
 */

declare(strict_types=1);

namespace Frootbox\PriceLists\Tests;

use Frootbox\Core\Config\Environment;
use Frootbox\Core\Extension\ExtensionPackage;
use Frootbox\Core\Extension\Extensions;
use Frootbox\Core\Page\CreatePage;
use Frootbox\Core\Page\PageHandler;
use Frootbox\Core\Tests\Support\FixtureSite;
use Frootbox\Core\Tests\Support\NotesTestCase;
use Frootbox\PriceLists\List\AddItem;
use Frootbox\PriceLists\List\AddSection;
use Frootbox\PriceLists\List\CreateList;
use Frootbox\PriceLists\List\PublishList;
use Nyholm\Psr7\ServerRequest;

/**
 * A website of the core fixtures with the price lists installed.
 */
abstract class PriceListsTestCase extends NotesTestCase
{
    public const string ROOT = __DIR__ . '/..';

    public static function package(): ExtensionPackage
    {
        return ExtensionPackage::fromManifest('frootbox/price-lists', (string) realpath(self::ROOT), psr4: ['Frootbox\PriceLists\\' => ['src/'], 'Frootbox\PriceLists\Migrations\\' => ['migrations/']]);
    }

    protected function environment(): Environment
    {
        return Environment::Production;
    }

    protected function extensions(): Extensions
    {
        return new Extensions([...FixtureSite::extensions('base', 'site', 'plugin')->packages, self::package()], 'price-lists');
    }

    protected function config(): array
    {
        return [
            'app' => ['name' => 'Testsite', 'url' => 'https://example.org'],
            'theme' => 'acme/site',
            'languages' => ['de' => ['title' => 'Deutsch'], 'en' => ['title' => 'English']],
        ];
    }

    /**
     * A list of coffees: one section with two items, one with two prices.
     *
     * @return array{id: string, section: string, espresso: string, filter: string}
     */
    protected function coffees(bool $publish = true): array
    {
        $id = $this->runner()->run(new CreateList(['de' => ['title' => 'Kaffee', 'note' => 'Alle Preise inkl. MwSt.']]))->id;
        $section = (string) $this->runner()->run(new AddSection($id, ['de' => ['title' => 'Bohnen', 'text' => 'Frisch geröstet']]))->key;
        $espresso = (string) $this->runner()->run(new AddItem($id, $section, ['de' => ['name' => 'Hafenmorgen', 'text' => 'Nussig']], [['amount' => '9,5', 'labels' => ['de' => '250 g']], ['amount' => 32, 'labels' => ['de' => '1 kg']]]))->key;
        $filter = (string) $this->runner()->run(new AddItem($id, $section, ['de' => ['name' => 'Elbblüte']], [['amount' => 10.5]], number: '7'))->key;

        if ($publish) {
            $this->runner()->run(new PublishList($id));
        }

        return ['id' => $id, 'section' => $section, 'espresso' => $espresso, 'filter' => $filter];
    }

    /**
     * A page with the given blocks in its main area.
     *
     * @param list<array<string, mixed>> $blocks
     */
    protected function page(string $title, array $blocks = []): string
    {
        $content = ['fields' => ['heading' => $title], 'areas' => ['main' => $blocks]];

        return $this->runner()->run(new CreatePage('acme/base/Page', ['de' => ['title' => $title, 'content' => $content]]))->id;
    }

    protected function html(string $path): string
    {
        return (string) $this->get(PageHandler::class)->handle(new ServerRequest('GET', 'https://example.org' . $path))->getBody();
    }
}
