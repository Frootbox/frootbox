<?php

/*
 * SPDX-License-Identifier: MIT
 */

declare(strict_types=1);

namespace Frootbox\PriceLists;

use Frootbox\Backend\Screen;
use Frootbox\Backend\SearchCommand;
use Frootbox\Backend\SearchLink;
use Frootbox\Core\Extension\Extension;
use Frootbox\Core\Extension\Registry;
use Frootbox\PriceLists\Backend\ListHandler;
use Frootbox\PriceLists\Backend\ListsHandler;
use Frootbox\PriceLists\List\AddItem;
use Frootbox\PriceLists\List\AddSection;
use Frootbox\PriceLists\List\CreateList;
use Frootbox\PriceLists\List\DeleteList;
use Frootbox\PriceLists\List\DiscardList;
use Frootbox\PriceLists\List\ListChoices;
use Frootbox\PriceLists\List\ListLists;
use Frootbox\PriceLists\List\PriceListStore;
use Frootbox\PriceLists\List\PublishList;
use Frootbox\PriceLists\List\RemoveItem;
use Frootbox\PriceLists\List\RemoveSection;
use Frootbox\PriceLists\List\ShowList;
use Frootbox\PriceLists\List\UpdateItem;
use Frootbox\PriceLists\List\UpdateList;
use Frootbox\PriceLists\List\UpdateSection;

/**
 * Price lists (decision 0368): built in the backend with sections and
 * items, shown by the block "Price list" in the style of a menu. The
 * screens come only with the backend.
 */
final class PriceListsExtension implements Extension
{
    public function register(Registry $registry): void
    {
        $registry->action(CreateList::class);
        $registry->action(UpdateList::class);
        $registry->action(AddSection::class);
        $registry->action(UpdateSection::class);
        $registry->action(RemoveSection::class);
        $registry->action(AddItem::class);
        $registry->action(UpdateItem::class);
        $registry->action(RemoveItem::class);
        $registry->action(PublishList::class);
        $registry->action(DiscardList::class);
        $registry->action(DeleteList::class);
        $registry->query(ListLists::class);
        $registry->query(ShowList::class);
        $registry->query(ListChoices::class);

        if (class_exists(Screen::class)) {
            $this->backend($registry);
        }
    }

    /**
     * The screens in the backend, only if it is installed.
     */
    private function backend(Registry $registry): void
    {
        $registry->mount('backend.path', '/cms')
            ->get('/price-lists', ListsHandler::class, 'frootbox.price-lists.lists')
            ->get('/price-lists/new', ListHandler::class, 'frootbox.price-lists.lists.new')
            ->get('/price-lists/{id:[0-7][0-9A-HJKMNP-TV-Z]{25}}', ListHandler::class, 'frootbox.price-lists.lists.show');

        $registry->add(Screen::class, new Screen('Price lists', 'frootbox.price-lists.lists', Screen::CONTENT, 'list', ListsHandler::PERMISSION, order: 27));
        $registry->add(SearchLink::class, new SearchLink(PriceListStore::TYPE, 'frootbox.price-lists.lists.show', 'id', 'list'));
        $registry->add(SearchCommand::class, new SearchCommand('New price list', 'frootbox.price-lists.lists.new', 'frootbox/price-lists/list.create'));
    }
}
