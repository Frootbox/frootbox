<?php

/*
 * SPDX-License-Identifier: MIT
 */

declare(strict_types=1);

namespace Frootbox\Backend\Tests\Http\Pages;

use Frootbox\Backend\Http\Pages\PagesHandler;
use Frootbox\Backend\Tests\Support\BackendTestCase;
use Frootbox\Core\Action\Context;
use Frootbox\Core\Extension\Extensions;
use Frootbox\Core\Page\CreatePage;
use Frootbox\Core\Tests\Support\FixtureSite;
use PHPUnit\Framework\Attributes\CoversClass;

/**
 * The layout of a page changes on its details (decision 0395).
 */
#[CoversClass(PagesHandler::class)]
final class PageLayoutTest extends BackendTestCase
{
    public function testTheDetailsOfAPageChangeItsLayout(): void
    {
        $page = $this->runner()->run(new CreatePage('acme/outline/Page', ['de' => ['title' => 'Start', 'content' => ['fields' => ['title' => 'Start']]]]), Context::system())->id;
        $this->createUser('admin@example.org', ['admin']);
        $this->createUser('editor@example.org', ['editor']);

        $html = $this->html($this->request('GET', '/cms/pages/' . $page, session: $this->signIn('admin@example.org')));
        self::assertStringContainsString('<fb-form action="page.update" refresh="page-tree page-detail" done="Die Seite hat ein neues Layout.">', $html);
        self::assertMatchesRegularExpression('~<select[^>]*name="layout"[^>]*>\s*<option value="acme/outline/OnePage">One page</option><option value="acme/outline/Page" selected>Seite</option>~', $html);
        self::assertStringContainsString('Layout ändern', $html);

        $editor = $this->html($this->request('GET', '/cms/pages/' . $page, session: $this->signIn('editor@example.org')));
        self::assertStringContainsString('name="layout"', $editor, 'Editors change it too, e.g. those of an agency.');
    }

    protected function extensions(): Extensions
    {
        return new Extensions([self::backend(), ...array_values(iterator_to_array(FixtureSite::extensions('outline')))], 'backend-layout-tests');
    }

    protected function config(): array
    {
        return ['app' => ['url' => 'https://example.org'], 'theme' => 'acme/outline', 'languages' => ['de' => ['title' => 'Deutsch']]];
    }
}
