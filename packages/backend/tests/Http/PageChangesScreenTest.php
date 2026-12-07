<?php

/*
 * SPDX-License-Identifier: MIT
 */

declare(strict_types=1);

namespace Frootbox\Backend\Tests\Http;

use Frootbox\Backend\Http\DashboardHandler;
use Frootbox\Backend\Http\Pages\PageChangesHandler;
use Frootbox\Backend\Tests\Support\BackendTestCase;
use Frootbox\Core\Action\Context;
use Frootbox\Core\Extension\Extensions;
use Frootbox\Core\Page\CreatePage;
use Frootbox\Core\Page\PublishPages;
use Frootbox\Core\Tests\Support\FixtureSite;
use PHPUnit\Framework\Attributes\CoversClass;

/**
 * What publishing a page would change, in the backend (decision 0395).
 */
#[CoversClass(PageChangesHandler::class)]
#[CoversClass(DashboardHandler::class)]
final class PageChangesScreenTest extends BackendTestCase
{
    private string $page;

    private string $session;

    protected function setUp(): void
    {
        parent::setUp();

        $this->page = $this->runner()->run(new CreatePage('acme/base/Page', ['de' => ['title' => 'Start', 'content' => ['fields' => ['heading' => 'Willkommen']]]]), Context::system())->id;
        $this->runner()->run(new PublishPages([$this->page]), Context::system());

        $this->createUser('admin@example.org', ['admin']);
        $this->session = $this->signIn('admin@example.org');
    }

    public function testShowsThePublishedValueAndTheDraft(): void
    {
        $this->action('page.update-field', ['id' => $this->page, 'language' => 'de', 'path' => 'heading', 'value' => 'Hallo', 'previous' => 'Willkommen'], $this->session);
        $this->action('page.update-field', ['id' => $this->page, 'language' => 'de', 'path' => 'heading', 'value' => 'Hallo Welt', 'previous' => 'Hallo'], $this->session);

        $dashboard = $this->html($this->request('GET', '/cms', session: $this->session));
        self::assertStringContainsString('href="/cms/pages/' . $this->page . '/changes"', $dashboard, 'Linked from the pages waiting.');
        self::assertStringContainsString('Änderungen ansehen', $dashboard);

        $details = $this->html($this->request('GET', '/cms/pages/' . $this->page, session: $this->session));
        self::assertStringContainsString('href="/cms/pages/' . $this->page . '/changes"', $details);

        $html = $this->html($this->request('GET', '/cms/pages/' . $this->page . '/changes', session: $this->session));
        self::assertStringContainsString('Änderungen von Start', $html);
        self::assertMatchesRegularExpression('/class="fb-change__old">.*Willkommen/', $html);
        self::assertMatchesRegularExpression('/class="fb-change__new">.*Hallo Welt/', $html);
        self::assertSame(1, substr_count($html, 'class="fb-change"'), 'The difference, not the steps.');

        $english = $this->html($this->request('GET', '/cms/pages/' . $this->page . '/changes?language=en', session: $this->session));
        self::assertStringNotContainsString('Hallo Welt', $english);

        self::assertSame(404, $this->request('GET', '/cms/pages/01JZZZZZZZZZZZZZZZZZZZZZZZ/changes', session: $this->session)->getStatusCode());
    }

    public function testSaysWhenTheDraftChangesNothing(): void
    {
        $this->action('page.update-field', ['id' => $this->page, 'language' => 'de', 'path' => 'heading', 'value' => 'Hallo', 'previous' => 'Willkommen'], $this->session);
        $this->action('page.update-field', ['id' => $this->page, 'language' => 'de', 'path' => 'heading', 'value' => 'Willkommen', 'previous' => 'Hallo'], $this->session);

        $html = $this->html($this->request('GET', '/cms/pages/' . $this->page . '/changes', session: $this->session));
        self::assertStringContainsString('Keine Unterschiede', $html);
        self::assertStringNotContainsString('class="fb-change"', $html);
    }

    protected function extensions(): Extensions
    {
        return new Extensions([self::backend(), ...array_values(iterator_to_array(FixtureSite::extensions('base', 'site')))], 'backend-changes-tests');
    }

    protected function config(): array
    {
        return ['app' => ['url' => 'https://example.org'], 'theme' => 'acme/site', 'languages' => ['de' => ['title' => 'Deutsch'], 'en' => ['title' => 'English']]];
    }
}
