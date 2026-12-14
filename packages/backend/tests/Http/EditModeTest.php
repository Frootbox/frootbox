<?php

/*
 * SPDX-License-Identifier: MIT
 */

declare(strict_types=1);

namespace Frootbox\Backend\Tests\Http;

use Frootbox\Backend\Design\Tokens;
use Frootbox\Backend\Http\EditModeHandler;
use Frootbox\Backend\Http\Pages\PagesHandler;
use Frootbox\Backend\Security\Csrf;
use Frootbox\Backend\Tests\Support\BackendTestCase;
use Frootbox\Backend\View\EditorBar;
use Frootbox\Core\Action\Context;
use Frootbox\Core\Ai\Provider;
use Frootbox\Core\Auth\AuthenticationMiddleware;
use Frootbox\Core\Cache\PageCache;
use Frootbox\Core\Config\Environment;
use Frootbox\Core\Design\UpdateDesign;
use Frootbox\Core\Extension\Extensions;
use Frootbox\Core\Extension\Registry;
use Frootbox\Core\Media\CreateMedium;
use Frootbox\Core\Media\UpdateMedium;
use Frootbox\Core\Media\Uploads;
use Frootbox\Core\Navigation\UpdateNavigation;
use Frootbox\Core\Page\CreatePage;
use Frootbox\Core\Page\EditMode;
use Frootbox\Core\Page\PublishPages;
use Frootbox\Core\Page\UpdatePage;
use Frootbox\Core\ProjectPaths;
use Frootbox\Core\Site\UpdateSite;
use Frootbox\Core\Tests\Fixtures\Ai\FakeAi;
use Frootbox\Core\Tests\Support\FixtureSite;
use Frootbox\Core\User\AssignRole;
use PHPUnit\Framework\Attributes\CoversClass;
use Psr\Http\Message\ResponseInterface;

#[CoversClass(EditModeHandler::class)]
#[CoversClass(EditorBar::class)]
#[CoversClass(Tokens::class)]
#[CoversClass(PagesHandler::class)]
final class EditModeTest extends BackendTestCase
{
    private string $start;

    private string $about;

    private string $session;

    protected function setUp(): void
    {
        parent::setUp();

        $this->start = $this->createPage(null, 'Start');
        $this->about = $this->createPage($this->start, 'Über uns');
        $this->runner()->run(new PublishPages([$this->start, $this->about]), Context::system());

        $this->createUser('admin@example.org', ['admin']);
        $this->session = $this->signIn('admin@example.org');
    }

    public function testSwitchesTheModeWithTheToken(): void
    {
        $csrf = [Csrf::HEADER => $this->csrfFor($this->session)];

        self::assertSame(403, $this->request('POST', '/cms/edit-mode', ['on' => '1'], $this->session)->getStatusCode(), 'Only with the token.');
        self::assertSame(401, $this->request('POST', '/cms/edit-mode', ['on' => '1'])->getStatusCode(), 'Only for users.');

        $on = $this->request('POST', '/cms/edit-mode', ['on' => '1'], $this->session, $csrf);
        self::assertSame(204, $on->getStatusCode());
        self::assertStringStartsWith(EditMode::COOKIE . '=1; Path=/; HttpOnly; SameSite=Lax; Max-Age=', $on->getHeaderLine('Set-Cookie'));
        self::assertStringEndsWith('; Secure', $on->getHeaderLine('Set-Cookie'));

        $off = $this->request('POST', '/cms/edit-mode', ['on' => '0', 'next' => '/ueber-uns'], $this->session, $csrf);
        self::assertSame(303, $off->getStatusCode());
        self::assertSame('/ueber-uns', $off->getHeaderLine('Location'));
        self::assertStringContainsString('Max-Age=0', $off->getHeaderLine('Set-Cookie'));

        $elsewhere = $this->request('POST', '/cms/edit-mode', ['on' => '1', 'next' => '//evil.example'], $this->session, $csrf);
        self::assertSame(204, $elsewhere->getStatusCode(), 'Only paths on this host.');
    }

    public function testPutsTheBarIntoPagesForEditors(): void
    {
        $this->runner()->run(new UpdatePage($this->about, ['de' => ['content' => ['fields' => ['heading' => 'Entwurf']]]]), Context::system());

        $guest = $this->request('GET', '/ueber-uns');
        self::assertStringNotContainsString('fb-edit', $this->html($guest), 'Guests get nothing of it.');
        self::assertSame('hit', $this->request('GET', '/ueber-uns')->getHeaderLine(PageCache::HEADER));

        $visitor = $this->html($this->page('/ueber-uns', editing: false));
        self::assertStringContainsString('<h1>Über uns</h1>', $visitor, 'Without the switch the page is as published.');
        $config = $this->bar($visitor);
        self::assertFalse($config['editing']);
        self::assertSame('/cms/edit-mode', $config['toggle']);
        self::assertFalse($config['designPage']);
        self::assertStringStartsWith(':host{', $config['tokens']);
        self::assertStringContainsString('src="/assets/frootbox/backend/assets/build/edit.js?v=', $visitor);
        self::assertStringNotContainsString('fb-field,fb-area', $visitor, 'The rule for marked places only in the mode.');

        $editing = $this->html($this->page('/ueber-uns'));
        self::assertStringContainsString('<h1 data-fb-field="heading" data-fb-type="headline"', $editing);
        self::assertStringContainsString('>Entwurf</h1>', $editing);
        self::assertStringContainsString('fb-field,fb-area', $editing);

        $config = $this->bar($editing);
        self::assertTrue($config['editing']);
        self::assertTrue($config['marking']);
        self::assertSame($this->csrfFor($this->session), $config['csrf']);
        self::assertSame('/cms/actions/', $config['actions']);
        self::assertSame('/cms/queries/', $config['queries']);
        self::assertNotNull($config['history']);
        self::assertSame('/cms/pages/' . $this->about . '/history', $config['history']['screen'], 'The history of a block (decision 0174).');
        self::assertSame('Text geändert', $config['history']['names']['actions']['page.update-field'] ?? null);
        self::assertSame('de', $config['language']);
        self::assertSame('Redaktionsleiste', $config['labels']['bar'], 'Its name in docs and trainings (decision 0137).');
        self::assertSame('Bearbeiten', $config['labels']['edit']);
        self::assertSame('Rückgängig', $config['labels']['undo']);
        self::assertSame('Änderungen offen', $config['labels']['changed'], 'Says what visitors see, not what one typed (decision 0141).');
        self::assertSame('Bei {count} Feldern fehlt noch etwas.', $config['labels']['problems'], 'Publishing names the fields it misses (decision 0143).');
        self::assertSame('Block darunter einfügen', $config['labels']['insertBelow']);
        self::assertSame('„{block}“ löschen?', $config['labels']['removeConfirm']);
        self::assertSame('Gliederung', $config['labels']['outline'], 'The panel of decision 0129.');
        self::assertSame('Aufbau', $config['labels']['structure'], 'The panel of decision 0410.');
        self::assertSame(['tablet' => 820, 'phone' => 390], $config['screens'], 'The widths of the preview, decision 0410.');
        self::assertSame('Vorschau beenden', $config['labels']['previewLeave']);
        self::assertSame('Inhalt', $config['labels']['contentTab'], 'The tabs of the block panel (decision 0410).');
        self::assertSame('Gestaltung', $config['labels']['appearance']);
        self::assertSame('Unterüberschrift', $config['labels']['subheading'], 'Ranks, not levels (decision 0129).');
        self::assertStringContainsString('.ProseMirror{', $editing);
        self::assertStringContainsString('[data-fb-field]:empty::before{content:attr(data-fb-label)', $editing, 'Empty fields show their label.');
        self::assertStringContainsString('[data-fb-field][data-fb-placeholder]:empty::before{content:attr(data-fb-placeholder)}', $editing, 'Or their placeholder (decision 0142).');
        $page = $config['page'];
        self::assertNotNull($page);
        self::assertSame([
            'id' => $this->about,
            'status' => 'changed',
            'locked' => false,
            'protected' => false,
            'layout' => 'acme/base/Page',
            'publish' => [$this->about],
            'offlineParents' => [],
            'mayPublish' => true,
            'mayDiscard' => true,
            'canPublish' => true,
            'canDiscard' => true,
            'published' => true,
            'backend' => '/cms/pages/' . $this->about,
            'draftUrl' => '/ueber-uns',
            'visitorUrl' => '/ueber-uns',
            // No plugin on this page (decision 0412).
            'plugin' => null,
        ], array_diff_key($page, ['settings' => true]));

        // The panel "Page" (decision 0347).
        self::assertSame([
            'start' => false,
            'editable' => true,
            'default' => 'de',
            'site' => 'Frootbox',
            'languages' => [[
                'code' => 'de',
                'title' => 'Deutsch',
                'direction' => 'ltr',
                'site' => 'Frootbox',
                'prefix' => 'example.org/',
                'base' => '/',
                'exists' => true,
                'url' => '/ueber-uns',
            ]],
            'inherited' => ['searchEngines' => null, 'siteSearch' => null],
        ], $page['settings'] ?? null);
        self::assertSame('Seite', $config['labels']['page']);
        self::assertSame('Fassung in {language} anlegen', $config['labels']['pageAddVersion']);
        self::assertSame('/cms/account', $config['account'], 'Account and signing out in "More".');
        self::assertSame('/cms/logout', $config['logout']);
        self::assertSame('Du', $config['labels']['you']);
    }

    public function testShowsTheDraftOfTheDesignInTheMode(): void
    {
        $this->runner()->run(new UpdateDesign(['radius' => '12px']), Context::system());

        self::assertStringContainsString('--radius:4px;', $this->html($this->request('GET', '/ueber-uns')), 'Guests see the published design.');
        $editing = $this->html($this->page('/ueber-uns'));
        self::assertStringContainsString('--radius:12px;', $editing);

        $config = $this->bar($editing);
        self::assertSame(['publish' => true, 'discard' => true], $config['design']);
        self::assertSame('Design', $config['labels']['design']);
        self::assertSame(['sans' => 'Serifenlos', 'serif' => 'Mit Serifen', 'rounded' => 'Abgerundet', 'mono' => 'Gleichbreit'], $config['labels']['fontNames']);
    }

    public function testTellsTheBarAboutTheFieldsOfTheWebsite(): void
    {
        $config = $this->bar($this->html($this->page('/ueber-uns')));
        self::assertSame(['draft' => false, 'publish' => true, 'discard' => true], $config['site']);

        $this->runner()->run(new UpdateSite('de', ['brand' => 'Bohnenglück']), Context::system());
        $html = $this->html($this->page('/ueber-uns'));
        self::assertSame(['draft' => true, 'publish' => true, 'discard' => true], $this->bar($html)['site']);
        self::assertStringContainsString('data-fb-field="brand" data-fb-type="headline" data-fb-label="Name" data-fb-site', $html);
    }

    public function testTellsTheBarAboutTheNavigations(): void
    {
        $navigations = $this->bar($this->html($this->page('/ueber-uns')))['navigations'];
        self::assertNotNull($navigations);
        self::assertSame(['main', 'footer'], array_column($navigations['list'], 'name'));
        self::assertSame(['name' => 'main', 'title' => 'Hauptmenü', 'depth' => 2, 'draft' => false, 'options' => [['name' => 'highlight', 'type' => 'boolean', 'label' => 'As button', 'choices' => []]]], $navigations['list'][0]);
        self::assertSame(['de'], $navigations['chain']);
        self::assertSame(['de' => 'Deutsch'], $navigations['languages']);
        self::assertTrue($navigations['publish']);
        self::assertSame('/cms/navigations', $navigations['screen']);

        $this->runner()->run(new UpdateNavigation('footer', ['de' => [['type' => 'email', 'email' => 'hallo@example.org']]]), Context::system());
        $navigations = $this->bar($this->html($this->page('/ueber-uns')))['navigations'];
        self::assertSame([false, true], array_column($navigations['list'] ?? [], 'draft'), 'A draft counts for publishing in the bar.');

        $this->runner()->run(new AssignRole($this->createUser('ann@example.org', []), 'editor', 'page:' . $this->about), Context::system());
        $this->session = $this->signIn('ann@example.org');
        self::assertNull($this->bar($this->html($this->page('/ueber-uns')))['navigations'], 'A branch is not enough for a navigation of the website.');
    }

    public function testTellsTheBarAboutTheMediaDraftsOfThePage(): void
    {
        $medium = $this->medium();
        $content = ['fields' => ['heading' => 'Bilder'], 'areas' => ['main' => [['block' => 'acme/media/Gallery', 'fields' => ['cover' => ['media' => $medium]]]]]];
        $pictures = $this->runner()->run(new CreatePage('acme/base/Page', ['de' => ['title' => 'Bilder', 'content' => $content]], $this->start), Context::system())->id;
        $other = $this->runner()->run(new CreatePage('acme/base/Page', ['de' => ['title' => 'Andere', 'content' => $content]], $this->start), Context::system())->id;
        $this->runner()->run(new PublishPages([$pictures, $other]), Context::system());

        self::assertSame(['drafts' => [], 'publish' => true, 'discard' => true], $this->bar($this->html($this->page('/bilder')))['media']);
        self::assertSame([], $this->bar($this->html($this->page('/ueber-uns')))['media']['drafts'] ?? null);

        $this->runner()->run(new UpdateMedium($medium, texts: ['de' => ['alt' => 'Neu']]), Context::system());
        $config = $this->bar($this->html($this->page('/bilder')));
        self::assertSame([['id' => $medium, 'name' => 'bild.png', 'elsewhere' => 1]], $config['media']['drafts'] ?? null, 'The other published page changes as well.');
        self::assertSame('Ändert {images} auch auf anderen veröffentlichten Seiten.', $config['labels']['mediaElsewhere']);
        self::assertSame([], $this->bar($this->html($this->page('/ueber-uns')))['media']['drafts'] ?? null, 'A page without the image has none.');
    }

    public function testOffersEditorsNoDesign(): void
    {
        $this->createUser('jane@example.org', ['editor']);
        $this->session = $this->signIn('jane@example.org');

        $config = $this->bar($this->html($this->page('/ueber-uns')));
        self::assertNull($config['design'], 'The design changes the whole website (decision 0138).');
        self::assertNotNull($config['site'], 'The fields of the website stay with the editors.');
    }

    public function testShowsWhatAnEditorMayDo(): void
    {
        $id = $this->createUser('jane@example.org', []);
        $this->runner()->run(new AssignRole($id, 'editor', 'page:' . $this->about), Context::system());
        $this->session = $this->signIn('jane@example.org');
        $team = $this->createPage($this->about, 'Team');

        $start = $this->bar($this->html($this->page('/')));
        self::assertFalse($start['marking'], 'Outside the branch nothing is marked.');
        self::assertNull($start['page'], 'And the bar shows nothing of the page.');
        self::assertNull($start['design'], 'The design is one for the website, a branch is not enough.');
        self::assertNull($start['site'], 'The fields of the website are the same on every page, a branch is not enough.');

        $config = $this->bar($this->html($this->page('/ueber-uns/team')));
        self::assertTrue($config['marking']);
        self::assertNotNull($config['page']);
        self::assertSame('draft', $config['page']['status']);
        self::assertFalse($config['page']['published']);
        self::assertNull($config['page']['visitorUrl']);
        self::assertSame($team, $config['page']['id']);
        self::assertTrue($config['page']['mayPublish'], 'Once a field changes, the bar offers to publish.');

        $none = $this->createUser('joe@example.org', []);
        self::assertGreaterThan(0, $none);
        $this->session = $this->signIn('joe@example.org');
        self::assertStringNotContainsString('fb-edit', $this->html($this->page('/')), 'Without page.show no bar.');
    }

    public function testLeadsFromThePageDetailsIntoTheMode(): void
    {
        $html = $this->html($this->request('GET', '/cms/pages/' . $this->about, session: $this->session));

        self::assertStringContainsString('<form method="post" action="/cms/edit-mode">', $html);
        self::assertStringContainsString('<input type="hidden" name="next" value="/ueber-uns">', $html);
    }

    protected function environment(): Environment
    {
        return Environment::Production;
    }

    protected function extensions(): Extensions
    {
        return new Extensions([self::backend(), ...array_values(iterator_to_array(FixtureSite::extensions('base', 'site', 'media')))], 'backend-edit-tests');
    }

    protected function config(): array
    {
        return ['app' => ['url' => 'https://example.org'], 'theme' => 'acme/site', 'languages' => ['de' => ['title' => 'Deutsch']]];
    }

    public function testSaysWhetherTheAiWritesOnlyWhileEditing(): void
    {
        // Decision 0430: the buttons of the AI come with ai.status.
        self::assertTrue($this->bar($this->html($this->page('/ueber-uns')))['ai']);
        self::assertFalse($this->bar($this->html($this->page('/ueber-uns', false)))['ai'], 'Not asked outside the editing mode.');

        FakeAi::$ready = false;
        self::assertFalse($this->bar($this->html($this->page('/ueber-uns')))['ai'], 'Not with a provider not set up.');
        self::assertSame('Mit KI schreiben', $this->bar($this->html($this->page('/ueber-uns')))['labels']['aiWriteField']);
    }

    public function testWithoutAProviderTheAiWritesNothing(): void
    {
        self::assertFalse($this->bar($this->html($this->page('/ueber-uns')))['ai']);
    }

    protected function register(Registry $registry): void
    {
        FakeAi::reset();

        if ('testSaysWhetherTheAiWritesOnlyWhileEditing' === $this->name()) {
            $registry->forPackage('acme/fake-ai', static fn() => $registry->add(Provider::class, new Provider('acme/fake-ai', 'Fake', FakeAi::class)));
        }
    }

    public function testSaysWhatTheDesignPageIs(): void
    {
        // Decision 0207: no page to change, but all elements in the draft.
        $config = $this->bar($this->html($this->page('/_design')));

        self::assertTrue($config['designPage']);
        self::assertNull($config['page']);
        self::assertSame('Alle Elemente der Website, im Entwurf.', $config['labels']['designPage']);
    }

    private function page(string $path, bool $editing = true): ResponseInterface
    {
        $response = $this->requestWithCookies($path, $editing);
        self::assertSame(200, $response->getStatusCode(), (string) $response->getBody());

        return $response;
    }

    private function requestWithCookies(string $path, bool $editing): ResponseInterface
    {
        $cookies = [AuthenticationMiddleware::COOKIE => $this->session];

        if ($editing) {
            $cookies[EditMode::COOKIE] = '1';
        }

        return $this->request('GET', $path, cookies: $cookies);
    }

    /**
     * @return array{editing: bool, marking: bool, ai: bool, csrf: ?string, actions: string, queries: string, language: string, toggle: string, account: string, logout: string, designPage: bool, tokens: string, screens: array{tablet: int, phone: int}, labels: array<string, string|array<string, string>>, page: array<string, mixed>|null, design: array{publish: bool, discard: bool}|null, site: array{draft: bool, publish: bool, discard: bool}|null, media: array{drafts: list<array{id: string, name: string, elsewhere: int}>, publish: bool, discard: bool}|null, history: array{screen: string, names: array{actions: array<string, string>, channels: array<string, string>, statuses: array<string, string>, states: array<string, string>}}|null, navigations: array{list: list<array{name: string, title: string, depth: int, draft: bool, options: list<array<string, mixed>>}>, chain: list<string>, languages: array<string, string>, publish: bool, discard: bool, screen: string}|null}
     */
    private function bar(string $html): array
    {
        self::assertSame(1, preg_match('~<script type="application/json" id="fb-edit-config">(.*?)</script>~s', $html, $match), 'The bar is in the page.');
        $config = json_decode($match[1], true, flags: \JSON_THROW_ON_ERROR);
        self::assertIsArray($config);

        /** @var array{editing: bool, marking: bool, ai: bool, csrf: ?string, actions: string, queries: string, language: string, toggle: string, account: string, logout: string, designPage: bool, tokens: string, screens: array{tablet: int, phone: int}, labels: array<string, string|array<string, string>>, page: array<string, mixed>|null, design: array{publish: bool, discard: bool}|null, site: array{draft: bool, publish: bool, discard: bool}|null, media: array{drafts: list<array{id: string, name: string, elsewhere: int}>, publish: bool, discard: bool}|null, history: array{screen: string, names: array{actions: array<string, string>, channels: array<string, string>, statuses: array<string, string>, states: array<string, string>}}|null, navigations: array{list: list<array{name: string, title: string, depth: int, draft: bool, options: list<array<string, mixed>>}>, chain: list<string>, languages: array<string, string>, publish: bool, discard: bool, screen: string}|null} $config */
        return $config;
    }

    private function medium(): string
    {
        $image = imagecreatetruecolor(320, 200);
        imagefilledrectangle($image, 0, 0, 160, 200, (int) imagecolorallocate($image, random_int(0, 255), random_int(0, 255), random_int(0, 255)));
        $file = $this->get(ProjectPaths::class)->var('bar-' . bin2hex(random_bytes(4)) . '.png');
        @mkdir(\dirname($file), 0o775, true);
        imagepng($image, $file);

        return $this->runner()->run(new CreateMedium($this->get(Uploads::class)->store($file, 'bild.png')), Context::system())->id;
    }

    private function createPage(?string $parentId, string $title): string
    {
        return $this->runner()->run(new CreatePage('acme/base/Page', ['de' => ['title' => $title, 'content' => ['fields' => ['heading' => $title]]]], $parentId), Context::system())->id;
    }
}
