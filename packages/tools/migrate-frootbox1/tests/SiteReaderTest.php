<?php

/*
 * SPDX-License-Identifier: MIT
 */

declare(strict_types=1);

namespace Frootbox\MigrateFrootbox1\Tests;

use Frootbox\MigrateFrootbox1\Source\Element;
use Frootbox\MigrateFrootbox1\Source\Item;
use Frootbox\MigrateFrootbox1\Source\SiteReader;
use PHPUnit\Framework\Attributes\CoversClass;
use PHPUnit\Framework\TestCase;

#[CoversClass(SiteReader::class)]
final class SiteReaderTest extends TestCase
{
    public function testReadsContactPersonsAsAListOfTheirPlugin(): void
    {
        $connection = OldSite::create();
        OldSite::persons($connection);

        $site = new SiteReader($connection)->read();
        $persons = $site->pages[1]->elements[0]->content->items['persons'];

        self::assertSame(['Erika Muster', 'Max Muster', 'Versteckt'], array_map(static fn(Item $item): string => $item->title, $persons), 'Highest orderId first, as Frootbox 1 shows them.');
        self::assertSame('Contact', $persons[0]->type());
        self::assertSame(['firstName' => 'Erika', 'lastName' => 'Muster', 'phone' => '0123 45', 'email' => 'erika@example.test', 'position' => 'Leitung', 'street' => 'Hafenstraße', 'streetNumber' => '1', 'zipcode' => '12345', 'city' => 'Musterstadt', 'address' => "Hafenstraße 1\n12345 Musterstadt"], $persons[0]->config);
        self::assertFalse($persons[2]->visible);
        self::assertSame('neu.jpg', $persons[0]->content->file('image')?->name, 'Of two images Frootbox 1 shows the one with the higher orderId.');
        self::assertArrayNotHasKey('image', $site->items[1]->content->files, 'Files of a contact do not land on the object with the same id.');
    }

    public function testOrdersNavigationsAsFrootbox1(): void
    {
        $connection = OldSite::create();
        $item = 'Frootbox\\Ext\\Core\\Navigation\\Navigations\\Items\\Page\\Item';
        $connection->insert('navigations_items', ['id' => 3, 'navId' => 1, 'parentId' => 0, 'orderId' => 1, 'title' => 'Kontakt', 'className' => $item, 'config' => '{"pageId":"2"}', 'visibility' => 2]);
        $connection->insert('navigations_items', ['id' => 4, 'navId' => 1, 'parentId' => 0, 'orderId' => 2, 'title' => 'Start', 'className' => $item, 'config' => '{"pageId":"1"}', 'visibility' => 2]);

        $titles = array_map(static fn($item): string => $item->title, new SiteReader($connection)->read()->navigations[0]->items);

        self::assertSame(['Start', 'Kontakt', 'Über uns', 'Versteckt'], $titles, 'Highest orderId first, without one last.');
    }

    public function testAPageKeepsTheAddressItHadLive(): void
    {
        $connection = OldSite::create();
        OldSite::suffixed($connection);
        $connection->insert('pages', ['id' => 4, 'parentId' => 1, 'lft' => 6, 'rgt' => 7, 'language' => 'de-DE', 'title' => 'Kurs 2', 'alias' => 'kurs-2', 'visibility' => 'Public', 'type' => 'Default']);
        $connection->insert('aliases', ['alias' => 'kurs', 'pageId' => 4, 'itemId' => 4, 'itemModel' => 'Frootbox\\Persistence\\Repositories\\Pages', 'language' => 'de-DE', 'status' => 301, 'config' => '{"target":"kurs-2"}']);

        $pages = new SiteReader($connection)->read()->pages;

        self::assertSame('ueber-uns', $pages[2]->path, 'Not "ueber-uns-1" from pages.alias: "ueber-uns" still leads to the page.');
        self::assertSame('', $pages[1]->path, 'Not "-2": the start page had no path.');
        self::assertSame('kurs-2', $pages[4]->path, 'A number of its own stays when the address without it only redirects.');
    }

    public function testOnlyRowsVisitorsSeeAreVisible(): void
    {
        $connection = OldSite::create();
        $link = 'Frootbox\\Ext\\Core\\HelpAndSupport\\Plugins\\Links\\Persistence\\Link';
        $connection->insert('assets', ['id' => 10, 'pageId' => 1, 'pluginId' => 1, 'orderId' => 2, 'className' => $link, 'title' => 'Öffentlich', 'visibility' => 2]);
        $connection->insert('assets', ['id' => 11, 'pageId' => 1, 'pluginId' => 1, 'orderId' => 1, 'className' => $link, 'title' => 'Nur Redaktion', 'visibility' => 1]);

        $items = new SiteReader($connection)->read()->items;

        self::assertTrue($items[10]->visible);
        self::assertFalse($items[11]->visible, 'Frootbox 1 shows visibility 1 only to editors who are signed in.');
    }

    public function testPluginsWithTheSameOrderComeNewestFirstAsMysqlGivesThem(): void
    {
        $connection = OldSite::create();

        foreach ([60 => 2, 61 => 1, 62 => 1] as $id => $order) {
            $connection->insert('content_elements', ['id' => $id, 'pageId' => 1, 'socket' => 'MainContent', 'orderId' => $order, 'className' => 'Frootbox\\Ext\\Core\\Editing\\Plugins\\Text\\Plugin', 'title' => 'Text', 'visibility' => 2]);
        }

        $ids = array_map(static fn(Element $element): int => $element->id, new SiteReader($connection)->read()->page(1)->elements ?? []);

        self::assertSame([60, 62, 61], array_values(array_intersect($ids, [60, 61, 62])));
    }

    public function testObjectsComeInTheOrderOfThePluginAndTheVideoGalleryShowsAll(): void
    {
        $connection = OldSite::create();
        $connection->insert('content_elements', ['id' => 50, 'pageId' => 1, 'socket' => 'MainContent', 'orderId' => 2, 'className' => 'Frootbox\\Ext\\Core\\HelpAndSupport\\Plugins\\Links\\Plugin', 'title' => 'Links', 'config' => '{"sorting":"NewestFirst"}', 'visibility' => 2]);
        $connection->insert('content_elements', ['id' => 51, 'pageId' => 1, 'socket' => 'MainContent', 'orderId' => 1, 'className' => 'Frootbox\\Ext\\Core\\Video\\Plugins\\Gallery\\Plugin', 'title' => 'Videos', 'visibility' => 2]);
        $link = 'Frootbox\\Ext\\Core\\HelpAndSupport\\Plugins\\Links\\Persistence\\Link';
        $video = 'Frootbox\\Ext\\Core\\Video\\Persistence\\Video';
        $connection->insert('assets', ['id' => 20, 'pageId' => 1, 'pluginId' => 50, 'orderId' => 0, 'className' => $link, 'title' => 'Alt', 'visibility' => 2, 'date' => '2021-10-06 15:06:30']);
        $connection->insert('assets', ['id' => 21, 'pageId' => 1, 'pluginId' => 50, 'orderId' => 0, 'className' => $link, 'title' => 'Neu', 'visibility' => 2, 'date' => '2024-10-21 16:06:00']);
        $connection->insert('assets', ['id' => 22, 'pageId' => 1, 'pluginId' => 51, 'orderId' => 0, 'className' => $video, 'title' => '2019', 'visibility' => 1, 'date' => '2019-07-13 00:00:00']);
        $connection->insert('assets', ['id' => 23, 'pageId' => 1, 'pluginId' => 51, 'orderId' => 0, 'className' => $video, 'title' => '2025', 'visibility' => 1, 'date' => '2025-06-21 17:18:40']);

        $elements = [];

        foreach (new SiteReader($connection)->read()->page(1)->elements ?? [] as $element) {
            $elements[$element->id] = $element->content->items['items'] ?? [];
        }

        self::assertSame(['Neu', 'Alt'], array_map(static fn(Item $item): string => $item->title, $elements[50]), 'NewestFirst sorts by date.');
        self::assertSame(['2025', '2019'], array_map(static fn(Item $item): string => $item->title, $elements[51]), 'The gallery shows the newest video first.');
        self::assertSame([true, true], array_map(static fn(Item $item): bool => $item->visible, $elements[51]), 'The video gallery of Frootbox 1 asks for no visibility.');
    }

    public function testThePersonsOfACategoryComeAsAListWithTheirPositionThere(): void
    {
        $connection = OldSite::create();
        OldSite::persons($connection);
        $connection->executeStatement('CREATE TABLE categories_2_items (id INTEGER PRIMARY KEY, categoryId INT, itemId INT, itemClass TEXT, config TEXT, pluginId INT, orderId INT)');
        $contact = 'Frootbox\\Ext\\Core\\HelpAndSupport\\Persistence\\Contact';
        $connection->insert('categories_2_items', ['id' => 1, 'categoryId' => 5, 'itemId' => 1, 'itemClass' => $contact, 'pluginId' => 1, 'orderId' => 1]);
        $connection->insert('categories_2_items', ['id' => 2, 'categoryId' => 5, 'itemId' => 2, 'itemClass' => $contact, 'config' => '{"position":"Vorstand"}', 'pluginId' => 1, 'orderId' => 2]);

        $teaser = array_values(array_filter(new SiteReader($connection)->read()->page(1)->elements ?? [], static fn(Element $element): bool => 1 === $element->id))[0];
        $group = $teaser->content->items['category-5'] ?? [];

        self::assertSame(['Max Muster', 'Erika Muster'], array_map(static fn(Item $item): string => $item->title, $group), 'The highest orderId of the link first.');
        self::assertSame(['Vorstand', 'Leitung'], array_map(static fn(Item $item): mixed => $item->config['position'] ?? null, $group), 'The position in the category wins.');
        self::assertSame("Hafenstraße 1\n12345 Musterstadt", $group[1]->config['address'] ?? null);
    }

    public function testTheCategoriesOfAnImageGalleryWithImagesAreItsAlbums(): void
    {
        $connection = OldSite::create();
        $connection->executeStatement('CREATE TABLE categories (id INTEGER PRIMARY KEY, rootId INT, parentId INT, lft INT, rgt INT, className TEXT, title TEXT, uid TEXT, visibility INT)');
        $category = 'Frootbox\\Ext\\Core\\Images\\Persistence\\Category';
        $uid = 'Frootbox-Persistence-Repositories-ContentElements:1:categories';
        $connection->insert('categories', ['id' => 9, 'rootId' => 9, 'parentId' => 0, 'lft' => 1, 'rgt' => 8, 'className' => $category, 'title' => 'Index', 'uid' => $uid, 'visibility' => 2]);
        $connection->insert('categories', ['id' => 10, 'rootId' => 9, 'parentId' => 9, 'lft' => 2, 'rgt' => 5, 'className' => $category, 'title' => '2025', 'uid' => $uid, 'visibility' => 2]);
        $connection->insert('categories', ['id' => 11, 'rootId' => 9, 'parentId' => 10, 'lft' => 3, 'rgt' => 4, 'className' => $category, 'title' => 'Rehkitze', 'uid' => $uid, 'visibility' => 2]);
        $connection->insert('categories', ['id' => 12, 'rootId' => 9, 'parentId' => 9, 'lft' => 6, 'rgt' => 7, 'className' => $category, 'title' => 'Leer', 'uid' => $uid, 'visibility' => 2]);
        $connection->insert('files', ['id' => 30, 'name' => 'kitz.jpg', 'type' => 'image/jpeg', 'size' => 10, 'path' => 'uploads/kitz.jpg', 'uid' => 'Frootbox-Ext-Core-Images-Persistence-Repositories-Categories:11:images']);

        $teaser = array_values(array_filter(new SiteReader($connection)->read()->page(1)->elements ?? [], static fn(Element $element): bool => 1 === $element->id))[0];
        $albums = $teaser->content->items['albums'] ?? [];

        self::assertSame(['2025 – Rehkitze'], array_map(static fn(Item $item): string => $item->title, $albums), 'Only categories with images, named by those above.');
        self::assertSame('kitz.jpg', $albums[0]->content->file('images')?->name);
    }
}
