<?php

/*
 * SPDX-License-Identifier: MIT
 */

declare(strict_types=1);

namespace Frootbox\PriceLists\Tests;

use Frootbox\Core\Action\InvalidInputException;
use Frootbox\PriceLists\List\AddItem;
use Frootbox\PriceLists\List\AddSection;
use Frootbox\PriceLists\List\CreateList;
use Frootbox\PriceLists\List\DeleteList;
use Frootbox\PriceLists\List\DiscardList;
use Frootbox\PriceLists\List\Item;
use Frootbox\PriceLists\List\ListChoices;
use Frootbox\PriceLists\List\ListLists;
use Frootbox\PriceLists\List\PriceListEditor;
use Frootbox\PriceLists\List\PriceListStatus;
use Frootbox\PriceLists\List\PriceListStore;
use Frootbox\PriceLists\List\PublishList;
use Frootbox\PriceLists\List\RemoveItem;
use Frootbox\PriceLists\List\RemoveSection;
use Frootbox\PriceLists\List\ShowList;
use Frootbox\PriceLists\List\UpdateItem;
use Frootbox\PriceLists\List\UpdateList;
use Frootbox\PriceLists\List\UpdateSection;
use PHPUnit\Framework\Attributes\CoversClass;

#[CoversClass(PriceListEditor::class)]
#[CoversClass(CreateList::class)]
#[CoversClass(AddSection::class)]
#[CoversClass(AddItem::class)]
#[CoversClass(UpdateItem::class)]
#[CoversClass(PublishList::class)]
final class PriceListsTest extends PriceListsTestCase
{
    public function testBuildsAListSectionBySection(): void
    {
        $list = $this->coffees(publish: false);
        $details = $this->runner()->ask(new ShowList($list['id']));
        $data = $details->current();

        self::assertSame(PriceListStatus::Draft, $details->status);
        self::assertSame('EUR', $data->currency);
        self::assertSame(['Hafenmorgen', 'Elbblüte'], array_map(static fn(Item $item): string => $item->name('de'), $data->sections[0]->items));
        self::assertSame(['9.50', '32.00'], array_map(static fn($price): string => $price->amount, $data->sections[0]->items[0]->prices), 'Amounts with a comma or as numbers are kept with two places.');
        self::assertSame('10.50', $data->sections[0]->items[1]->prices[0]->amount);
        self::assertSame('7', $data->sections[0]->items[1]->number);
        self::assertNull($this->get(PriceListStore::class)->published($list['id']), 'Nothing is online before publishing.');
    }

    public function testMovesAndRemovesSectionsAndItems(): void
    {
        $list = $this->coffees(publish: false);
        $id = $list['id'];
        $decaf = (string) $this->runner()->run(new AddSection($id, ['de' => ['title' => 'Entkoffeiniert']], position: 0))->key;

        self::assertSame(['Entkoffeiniert', 'Bohnen'], array_map(static fn($section): string => $section->title('de'), $this->runner()->ask(new ShowList($id))->current()->sections), 'A position puts it in front.');

        $this->runner()->run(new UpdateItem($id, $list['filter'], section: $decaf));
        $this->runner()->run(new UpdateItem($id, $list['espresso'], translations: ['de' => ['name' => 'Hafenmorgen Espresso']], position: 5));
        $this->runner()->run(new UpdateSection($id, $list['section'], translations: ['de' => ['text' => '']], position: 0));
        $data = $this->runner()->ask(new ShowList($id))->current();

        self::assertSame(['Bohnen', 'Entkoffeiniert'], array_map(static fn($section): string => $section->title('de'), $data->sections));
        self::assertSame('', $data->sections[0]->text('de'));
        self::assertSame(['Hafenmorgen Espresso'], array_map(static fn(Item $item): string => $item->name('de'), $data->sections[0]->items));
        self::assertSame('Nussig', $data->sections[0]->items[0]->text('de'), 'Texts left out stay.');
        self::assertSame(['Elbblüte'], array_map(static fn(Item $item): string => $item->name('de'), $data->sections[1]->items), 'Moved into the other section.');

        $this->runner()->run(new RemoveItem($id, $list['espresso']));
        $this->runner()->run(new RemoveSection($id, $decaf));
        self::assertSame(0, $this->runner()->ask(new ShowList($id))->current()->count());

        $this->expectException(InvalidInputException::class);
        $this->runner()->run(new UpdateItem($id, $list['filter']));
    }

    public function testKeepsTheLabelsOfOtherLanguages(): void
    {
        $list = $this->coffees(publish: false);
        $this->runner()->run(new UpdateItem($list['id'], $list['espresso'], prices: [['amount' => '9.50', 'labels' => ['en' => '250 g']], ['amount' => '30', 'labels' => ['en' => '1 kg']], ['amount' => '', 'labels' => ['en' => '']]]));
        $item = $this->runner()->ask(new ShowList($list['id']))->current()->item($list['espresso']);
        self::assertNotNull($item);
        $prices = $item->prices;

        self::assertCount(2, $prices, 'An empty row of the form is no price.');
        self::assertSame(['de' => '250 g', 'en' => '250 g'], $prices[0]->labels);
        self::assertSame('30.00', $prices[1]->amount);
    }

    public function testChecksTheInput(): void
    {
        $id = $this->runner()->run(new CreateList(['de' => ['title' => 'Kaffee']]))->id;
        $section = (string) $this->runner()->run(new AddSection($id, ['de' => ['title' => 'Bohnen']]))->key;

        foreach ([
            [['amount' => '9.999']],
            [['amount' => 'neun']],
            [['amount' => 1.005]],
            [['amount' => '1'], ['amount' => '2'], ['amount' => '3'], ['amount' => '4'], ['amount' => '5']],
            [['amount' => '1', 'labels' => ['fr' => 'petit']]],
        ] as $prices) {
            try {
                $this->runner()->run(new AddItem($id, $section, ['de' => ['name' => 'Hafenmorgen']], $prices));
                self::fail('Not a valid price: ' . json_encode($prices));
            } catch (InvalidInputException $error) {
                self::assertNotEmpty($error->errors);
            }
        }

        try {
            $this->runner()->run(new UpdateList($id, currency: 'eu€'));
            self::fail('No currency.');
        } catch (InvalidInputException $error) {
            self::assertArrayHasKey('/currency', $error->errors);
        }

        $this->runner()->run(new UpdateList($id, currency: 'chf'));
        self::assertSame('CHF', $this->runner()->ask(new ShowList($id))->current()->currency);
    }

    public function testPublishesOnlyACompleteList(): void
    {
        $id = $this->runner()->run(new CreateList(['de' => ['title' => 'Kaffee'], 'en' => ['title' => '']]))->id;

        try {
            $this->runner()->run(new PublishList($id));
            self::fail('A list without items is not published.');
        } catch (InvalidInputException $error) {
            self::assertArrayHasKey('/sections', $error->errors);
            self::assertArrayHasKey('/translations/en/title', $error->errors);
        }

        $this->runner()->run(new UpdateList($id, ['en' => ['title' => 'Coffee']]));
        $section = (string) $this->runner()->run(new AddSection($id, ['de' => ['title' => 'Bohnen']]))->key;
        $this->runner()->run(new AddItem($id, $section, ['de' => ['name' => 'Hafenmorgen']], [['amount' => '9.50', 'labels' => ['de' => '250 g']], ['amount' => '32']]));

        try {
            $this->runner()->run(new PublishList($id));
            self::fail('An item needs a name in every language, and several prices their labels.');
        } catch (InvalidInputException $error) {
            self::assertSame([
                '/sections/0/items/0/translations/en/name',
                '/sections/0/items/0/prices/0/labels/en',
                '/sections/0/items/0/prices/1/labels/de',
                '/sections/0/items/0/prices/1/labels/en',
            ], array_keys($error->errors));
        }

        $item = $this->runner()->ask(new ShowList($id))->current()->sections[0]->items[0]->key;
        $this->runner()->run(new UpdateItem($id, $item, translations: ['en' => ['name' => 'Harbour Morning']], prices: [['amount' => '9.50']]));
        $published = $this->runner()->run(new PublishList($id));

        self::assertSame(PriceListStatus::Published, $published->status);
        self::assertSame(1, $published->version);
    }

    public function testListsDiscardsAndDeletes(): void
    {
        $list = $this->coffees();
        $draft = $this->runner()->run(new CreateList(['de' => ['title' => 'Apfelkuchen']]))->id;

        self::assertSame(['Apfelkuchen', 'Kaffee'], array_map(static fn($summary): string => $summary->title, $this->runner()->ask(new ListLists())));
        self::assertSame([['value' => $list['id'], 'label' => 'Kaffee']], $this->runner()->ask(new ListChoices()), 'Only published lists are choices.');

        $this->runner()->run(new UpdateList($list['id'], ['de' => ['title' => 'Kaffee und Tee']]));
        self::assertSame(PriceListStatus::Changed, $this->runner()->ask(new ShowList($list['id']))->status);
        self::assertSame(PriceListStatus::Published, $this->runner()->run(new DiscardList($list['id']))?->status);
        self::assertNull($this->runner()->run(new DiscardList($draft)), 'A list never published is gone.');

        $this->runner()->run(new DeleteList($list['id']));
        self::assertSame([], $this->runner()->ask(new ListLists()));
    }
}
