<?php

/*
 * SPDX-License-Identifier: MIT
 */

declare(strict_types=1);

namespace Frootbox\Backend\Tests\Http;

use Doctrine\DBAL\Connection;
use Frootbox\Backend\Http\ActionHandler;
use Frootbox\Backend\Http\AiChannel;
use Frootbox\Backend\Http\QueryHandler;
use Frootbox\Backend\Security\Csrf;
use Frootbox\Backend\Tests\Support\BackendTestCase;
use Frootbox\Backend\View\BackendView;
use Frootbox\Core\Action\ActionLog;
use Frootbox\Core\Action\Context;
use Frootbox\Core\Ai\Provider;
use Frootbox\Core\Extension\Extensions;
use Frootbox\Core\Extension\Registry;
use Frootbox\Core\Page\CreatePage;
use Frootbox\Core\Tests\Fixtures\Ai\FakeAi;
use Frootbox\Core\Tests\Support\FixtureSite;
use PHPUnit\Framework\Attributes\CoversClass;

#[CoversClass(AiChannel::class)]
#[CoversClass(ActionHandler::class)]
#[CoversClass(QueryHandler::class)]
#[CoversClass(BackendView::class)]
final class AssistantTest extends BackendTestCase
{
    private string $session;

    protected function setUp(): void
    {
        parent::setUp();
        $this->createUser('admin@example.org', ['admin']);
        $this->session = $this->signIn('admin@example.org');
    }

    public function testTheSidebarHasTheAssistantOnlyWithAProvider(): void
    {
        $html = $this->html($this->request('GET', '/cms', session: $this->session));

        self::assertStringContainsString('<fb-assistant queries="/cms/queries/"', $html);
        self::assertStringContainsString('&quot;assistant&quot;:&quot;Assistent&quot;', $html, 'The texts in the language of the backend.');
        self::assertSame([], FakeAi::$requests, 'Showing the button asks no model.');

        FakeAi::$ready = false;
        self::assertStringNotContainsString('<fb-assistant', $this->html($this->request('GET', '/cms', session: $this->session)), 'Not without the key of the provider.');
    }

    public function testWithoutAProviderThereIsNoAssistant(): void
    {
        self::assertStringNotContainsString('<fb-assistant', $this->html($this->request('GET', '/cms', session: $this->session)));
    }

    public function testWhatTheAssistantRunsStandsOnTheChannelAi(): void
    {
        $csrf = [Csrf::HEADER => $this->csrfFor($this->session)];
        $page = $this->runner()->run(new CreatePage('acme/base/Page', ['de' => ['title' => 'Start', 'content' => ['fields' => ['heading' => 'Start']]]]), Context::system())->id;

        $response = $this->request('POST', '/cms/actions/page.update', session: $this->session, headers: $csrf + [AiChannel::HEADER => 'ai'], json: ['id' => $page, 'translations' => ['de' => ['title' => 'Neu']]]);
        self::assertSame(200, $response->getStatusCode(), (string) $response->getBody());
        self::assertSame('ai', $this->get(Connection::class)->fetchOne('SELECT channel FROM ' . ActionLog::ENTRIES . ' ORDER BY id DESC LIMIT 1'));

        $this->request('POST', '/cms/actions/page.update', session: $this->session, headers: $csrf + [AiChannel::HEADER => 'mcp'], json: ['id' => $page, 'translations' => ['de' => ['title' => 'Neuer']]]);
        self::assertSame('web', $this->get(Connection::class)->fetchOne('SELECT channel FROM ' . ActionLog::ENTRIES . ' ORDER BY id DESC LIMIT 1'), 'The header only turns web into ai.');

        $query = $this->request('GET', '/cms/queries/action.find?query=update+page', session: $this->session, headers: [AiChannel::HEADER => 'ai', 'Accept' => 'application/json']);
        self::assertSame(200, $query->getStatusCode());
        self::assertStringContainsString('"tool":"page_update"', (string) $query->getBody());
    }

    protected function extensions(): Extensions
    {
        return new Extensions([self::backend(), ...array_values(iterator_to_array(FixtureSite::extensions('base', 'site')))], 'backend-assistant-tests');
    }

    protected function config(): array
    {
        return ['app' => ['url' => 'https://example.org'], 'theme' => 'acme/site', 'languages' => ['de' => ['title' => 'Deutsch']]];
    }

    protected function register(Registry $registry): void
    {
        FakeAi::reset();

        if ('testWithoutAProviderThereIsNoAssistant' !== $this->name()) {
            $registry->forPackage('acme/fake-ai', static fn() => $registry->add(Provider::class, new Provider('acme/fake-ai', 'Fake', FakeAi::class)));
        }
    }
}
