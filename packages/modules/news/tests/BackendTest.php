<?php

/*
 * SPDX-License-Identifier: MIT
 */

declare(strict_types=1);

namespace Frootbox\News\Tests;

use Frootbox\Backend\Tests\Support\BackendTestCase;
use Frootbox\Backend\View\EditorBar;
use Frootbox\Core\Action\Context;
use Frootbox\Core\Auth\AuthenticationMiddleware;
use Frootbox\Core\Extension\ExtensionPackage;
use Frootbox\Core\Extension\Extensions;
use Frootbox\Core\Extension\Registry;
use Frootbox\Core\ObjectField\ObjectFieldSet;
use Frootbox\Core\Page\CreatePage;
use Frootbox\Core\Page\EditMode;
use Frootbox\Core\Page\PublishPages;
use Frootbox\Core\Plugin\AssignPlugin;
use Frootbox\Core\Plugin\CreateSpace;
use Frootbox\Core\Tests\Support\FixtureSite;
use Frootbox\Core\User\CreateRole;
use Frootbox\News\Article\Articles;
use Frootbox\News\Article\ArticleStore;
use Frootbox\News\Article\ArticleTranslations;
use Frootbox\News\Article\CreateArticle;
use Frootbox\News\Article\PublishArticles;
use Frootbox\News\Article\UpdateArticle;
use Frootbox\News\ArticlePlugin;
use Frootbox\News\Backend\ArticleHandler;
use Frootbox\News\Backend\ArticlesHandler;
use Frootbox\News\NewsExtension;
use PHPUnit\Framework\Attributes\CoversClass;

#[CoversClass(ArticlesHandler::class)]
#[CoversClass(ArticleHandler::class)]
#[CoversClass(EditorBar::class)]
#[CoversClass(NewsExtension::class)]
final class BackendTest extends BackendTestCase
{
    protected function tables(): array
    {
        return [ArticleTranslations::TABLE, Articles::TABLE, 'frootbox_news_article_categories', 'frootbox_news_categories'];
    }

    protected function extensions(): Extensions
    {
        $news = ExtensionPackage::fromManifest('frootbox/news', (string) realpath(NewsTestCase::ROOT), psr4: ['Frootbox\News\\' => ['src/'], 'Frootbox\News\Migrations\\' => ['migrations/']]);

        return new Extensions([self::backend(), ...FixtureSite::extensions('base', 'site')->packages, $news], 'news-backend');
    }

    protected function config(): array
    {
        return ['app' => ['url' => 'https://example.org'], 'theme' => 'acme/site', 'languages' => ['de' => ['title' => 'Deutsch'], 'en' => ['title' => 'English']]];
    }

    public function testEditorsLookAfterTheArticlesAtTheBlock(): void
    {
        $start = $this->runner()->run(new CreatePage('acme/base/Page', ['de' => ['title' => 'Start', 'content' => ['fields' => ['heading' => 'Start'], 'areas' => ['main' => []]]]]), Context::system())->id;
        $news = $this->runner()->run(new CreatePage('acme/base/Page', ['de' => ['title' => 'Aktuelles', 'content' => ['fields' => ['heading' => 'Aktuelles'], 'areas' => ['main' => []]]]], $start), Context::system())->id;
        $this->runner()->run(new AssignPlugin($news, ArticleStore::TYPE), Context::system());
        $this->runner()->run(new PublishPages([$start, $news]), Context::system());
        $first = $this->runner()->run(new CreateArticle(['de' => ['title' => 'Erstes']], new \DateTimeImmutable('2026-01-10')), Context::system())->id;
        $this->runner()->run(new PublishArticles([$first]), Context::system());
        $this->runner()->run(new UpdateArticle($first, ['de' => ['title' => 'Erstes, überarbeitet']]), Context::system());
        $second = $this->runner()->run(new CreateArticle(['de' => ['title' => 'Zweites']], new \DateTimeImmutable('2026-05-10')), Context::system())->id;
        $this->createUser('editor@example.org', ['editor']);
        $cookies = [AuthenticationMiddleware::COOKIE => $this->signIn('editor@example.org'), EditMode::COOKIE => '1'];

        $visitor = $this->html($this->request('GET', '/aktuelles'));
        self::assertStringContainsString('>Erstes</a>', $visitor);
        self::assertStringNotContainsString('Zweites', $visitor);

        $html = $this->html($this->request('GET', '/aktuelles', cookies: $cookies));
        self::assertStringContainsString('<a href="/aktuelles/erstes">Erstes, überarbeitet</a>', $html, 'Editors see the drafts in the list (decision 0412).');
        self::assertStringContainsString('<li class="news-teaser news-teaser--draft">', $html);
        self::assertMatchesRegularExpression('~<span class="news-teaser__badge">Entwurf</span></p>\s*<h\d class="news-teaser__title">Zweites</h\d>~', $html, 'An article that was never published has no address yet.');
        self::assertStringContainsString('<span class="news-teaser__badge">Änderungen offen</span>', $html);
        self::assertStringContainsString('Erstes, überarbeitet', $this->html($this->request('GET', '/aktuelles/erstes', cookies: $cookies)), 'The page of an article shows its draft.');

        $config = $this->bar($html);
        self::assertSame([$second, $first], array_column($config['objects'], 'id'), 'The bar publishes them with the page (decision 0241).');
        self::assertSame('News „Zweites“', $config['objects'][0]['name']);
        $plugin = $config['plugin'];
        self::assertIsArray($plugin);
        self::assertSame(ArticleStore::TYPE, $plugin['type']);
        self::assertSame('default', $plugin['space']);
        self::assertSame('News', $plugin['label']);
        self::assertSame(ArticlePlugin::LIST_BLOCK, $plugin['block']);
        self::assertSame('Neuer Artikel', $plugin['create'], 'Editors may create articles.');
        self::assertSame('/cms/news/new?space=default', $plugin['new']);
        self::assertSame([
            ['id' => $second, 'title' => 'Zweites', 'draft' => true, 'published' => false, 'url' => null, 'edit' => '/cms/news/' . $second, 'publish' => true, 'discard' => true, 'unpublish' => false, 'delete' => true],
            ['id' => $first, 'title' => 'Erstes, überarbeitet', 'draft' => true, 'published' => true, 'url' => '/aktuelles/erstes', 'edit' => '/cms/news/' . $first, 'publish' => true, 'discard' => true, 'unpublish' => true, 'delete' => true],
        ], $plugin['entries']);

        self::assertNull($this->bar($this->html($this->request('GET', '/', cookies: $cookies)))['plugin'], 'A page without a plugin.');
    }

    public function testEditorsWriteAndPublishArticles(): void
    {
        $this->createUser('editor@example.org', ['editor']);
        $session = $this->signIn('editor@example.org');

        $list = $this->html($this->request('GET', '/cms/news', session: $session));
        self::assertStringContainsString('href="/cms/news" aria-current="page"', $list, 'The sidebar has the screen.');
        self::assertStringContainsString('href="/cms/news/new"', $list);
        self::assertStringContainsString('Noch keine Artikel', $list);

        $new = $this->html($this->request('GET', '/cms/news/new', session: $session));
        self::assertStringContainsString('<fb-form action="frootbox/news/article.create" next="/cms/news/{id}"', $new);
        self::assertStringContainsString('<fb-rich-text', $new);
        self::assertStringContainsString('<fb-image-input', $new);
        self::assertStringContainsString('src="/cms/queries/media.list"', $new);

        $category = $this->id($this->action('category.create', ['group' => 'frootbox/news/categories', 'translations' => ['de' => ['title' => 'Presse'], 'en' => ['title' => '', 'slug' => '']]], $session));
        $created = $this->action('frootbox/news/article.create', [
            'translations' => ['de' => ['title' => 'Neue Sorten', 'teaser' => 'Frisch geröstet.', 'text' => ['type' => 'doc', 'content' => [['type' => 'paragraph', 'content' => [['type' => 'text', 'text' => 'Fruchtig.']]]]]]],
            'date' => null,
            'image' => [],
            'categories' => [$category],
            'tags' => ['Röstung, frisch'],
        ], $session);
        $id = $this->id($created);

        $show = $this->html($this->request('GET', '/cms/news/' . $id, session: $session));
        self::assertStringContainsString('<h1 class="fb-heading-1" tabindex="-1" data-fb-focus>Neue Sorten</h1>', $show);
        self::assertStringContainsString('name="translations.de.slug"', $show);
        self::assertStringContainsString('value="neue-sorten"', $show);
        self::assertStringContainsString('&quot;text&quot;:&quot;Fruchtig.&quot;', $show, 'The text goes to <fb-rich-text> as JSON.');
        self::assertMatchesRegularExpression('/name="categories\[\]"[^>]*value="' . $category . '"[^>]*checked/', $show);
        self::assertMatchesRegularExpression('~name="tags\[\]" value="[0-9A-Z]{26}" checked>\s*<span class="fb-check__text"><span>Röstung, frisch</span>~', $show, 'A typed word became a tag.');
        self::assertStringContainsString('data-type="comma"', $show, 'More can be typed.');
        self::assertStringContainsString('<fb-form action="frootbox/news/article.publish"', $show);
        self::assertStringContainsString('commandfor="article-discard"', $show);
        self::assertStringNotContainsString('commandfor="article-unpublish"', $show, 'A draft cannot go offline.');

        $english = $this->html($this->request('GET', '/cms/news/' . $id . '?language=en', session: $session));
        self::assertStringContainsString('Noch keine Fassung in English', $english);
        self::assertStringContainsString('name="translations.en.title" value="Neue Sorten"', $english);

        $this->action('frootbox/news/article.publish', ['ids' => [$id]], $session);
        $published = $this->html($this->request('GET', '/cms/news/' . $id, session: $session));
        self::assertStringNotContainsString('<fb-form action="frootbox/news/article.publish"', $published);
        self::assertStringContainsString('commandfor="article-unpublish"', $published);

        $list = $this->html($this->request('GET', '/cms/news', session: $session));
        self::assertStringContainsString('href="/cms/news/' . $id . '">Neue Sorten</a>', $list);
        self::assertStringNotContainsString('Neue Sorten', $this->html($this->request('GET', '/cms/news?q=kaffee', session: $session)));

        self::assertStringContainsString('href="/cms/categories?group=frootbox/news/categories"', $list, 'The categories are those of the core.');
        $categories = $this->html($this->request('GET', '/cms/categories?group=frootbox/news/categories', session: $session));
        self::assertStringContainsString('data-fb-focus>Kategorien der News</h2>', $categories);
        self::assertStringContainsString('?category=presse', $categories);
    }

    public function testTheFormHasTheFurtherFieldsOfTheTheme(): void
    {
        $this->get(Registry::class)->add(ObjectFieldSet::class, new ObjectFieldSet(ArticleStore::TYPE, [
            'subtitle' => ['type' => 'text', 'label' => 'Subtitle', 'maxLength' => 40],
            'featured' => ['type' => 'boolean', 'label' => 'Featured', 'description' => 'Shown first.'],
            'code' => ['type' => 'text', 'translatable' => false],
            'downloads' => ['type' => 'list', 'fields' => ['file' => ['type' => 'file']]],
        ]));
        $this->createUser('editor@example.org', ['editor']);
        $session = $this->signIn('editor@example.org');
        self::assertStringContainsString('name="fields.subtitle.de"', $this->html($this->request('GET', '/cms/news/new', session: $session)));

        $id = $this->id($this->action('frootbox/news/article.create', ['translations' => ['de' => ['title' => 'Neue Sorten']], 'fields' => ['subtitle' => ['de' => 'Aus Peru'], 'featured' => true, 'code' => 'A1']], $session));
        $show = $this->html($this->request('GET', '/cms/news/' . $id, session: $session));
        self::assertStringContainsString('<legend class="fb-fieldset__legend">Weitere Felder</legend>', $show);
        self::assertMatchesRegularExpression('~name="fields.subtitle.de"[^>]*lang="de"[^>]*data-empty="null"[^>]*maxlength="40"~', $show, 'A text per language, empty removes it.');
        self::assertStringContainsString('value="Aus Peru"', $show);
        self::assertMatchesRegularExpression('~name="fields.featured" value="1" checked>\s*<span class="fb-check__text"><span>Featured</span><span class="fb-hint">Shown first.</span>~', $show);
        self::assertStringContainsString('name="fields.code"', $show, 'One value for all languages.');
        self::assertStringContainsString('Diese Art Feld lässt sich hier noch nicht bearbeiten', $show, 'A list waits for its editor.');

        $this->action('frootbox/news/article.update', ['id' => $id, 'fields' => ['subtitle' => ['de' => null], 'featured' => false]], $session);
        $show = $this->html($this->request('GET', '/cms/news/' . $id, session: $session));
        self::assertStringContainsString('value="" id="article-fields-subtitle" name="fields.subtitle.de"', $show, 'Null removed it.');
        self::assertDoesNotMatchRegularExpression('~name="fields.featured" value="1" checked~', $show);
    }

    public function testAnArticleMovesToAnotherSpaceInTheForm(): void
    {
        $this->createUser('editor@example.org', ['editor']);
        $session = $this->signIn('editor@example.org');
        $id = $this->id($this->action('frootbox/news/article.create', ['translations' => ['de' => ['title' => 'Interview']]], $session));
        self::assertStringNotContainsString('name="space"', $this->html($this->request('GET', '/cms/news/' . $id, session: $session)), 'With one space nothing to choose.');

        $press = $this->runner()->run(new CreateSpace(ArticleStore::TYPE, 'Presse'), Context::system())->id;
        $show = $this->html($this->request('GET', '/cms/news/' . $id, session: $session));
        self::assertMatchesRegularExpression('~<select[^>]*id="article-space" name="space"~', $show, 'The space to move it to (decision 0244).');
        self::assertStringContainsString('<option value="default" selected>News</option><option value="' . $press . '">Presse</option>', $show);
        self::assertStringContainsString('Verschiebt es mit dem Veröffentlichen.', $show);

        $this->action('frootbox/news/article.update', ['id' => $id, 'space' => $press], $session);
        self::assertStringContainsString('<option value="' . $press . '" selected>Presse</option>', $this->html($this->request('GET', '/cms/news/' . $id, session: $session)));
    }

    public function testAnEmptyLanguageOfACategoryIsNone(): void
    {
        $this->createUser('editor@example.org', ['editor']);
        $session = $this->signIn('editor@example.org');

        $created = $this->action('category.create', ['group' => 'frootbox/news/categories', 'translations' => ['de' => ['title' => 'Termine'], 'en' => ['title' => 'Events']]], $session);
        $updated = $this->action('category.update', ['id' => $this->id($created), 'translations' => ['de' => ['title' => 'Termine', 'slug' => 'termine'], 'en' => ['title' => '', 'slug' => '']]], $session);
        $translations = $this->data($updated, 'translations');
        self::assertIsArray($translations);
        self::assertSame(['de'], array_keys($translations));

        $error = $this->action('category.create', ['group' => 'frootbox/news/categories', 'translations' => ['de' => ['title' => '', 'slug' => '']]], $session, 422);
        self::assertStringContainsString('"pointer":"\\/translations\\/de\\/title"', json_encode($error, \JSON_THROW_ON_ERROR));
    }

    public function testOthersSeeNoNews(): void
    {
        $this->runner()->run(new CreateRole('guest-writer', 'Writer', ['page.tree']), Context::system());
        $this->createUser('writer@example.org', ['guest-writer']);
        $session = $this->signIn('writer@example.org');

        self::assertStringNotContainsString('href="/cms/news"', $this->html($this->request('GET', '/cms', session: $session)));
        self::assertSame(403, $this->request('GET', '/cms/news', session: $session)->getStatusCode());
    }

    /**
     * @param array<mixed> $answer
     */
    private function id(array $answer): string
    {
        $id = $this->data($answer, 'id');
        self::assertIsString($id);

        return $id;
    }

    /**
     * @param array<mixed> $answer
     *
     * @return mixed a value of the result
     */
    private function data(array $answer, string $key): mixed
    {
        self::assertIsArray($answer['data'] ?? null);

        return $answer['data'][$key] ?? null;
    }

    /**
     * The configuration of the editor bar in a page.
     *
     * @return array{objects: list<array{id: string, name: string}>, plugin: array<string, mixed>|null, labels: array<string, string>}
     */
    private function bar(string $html): array
    {
        self::assertSame(1, preg_match('~<script type="application/json" id="fb-edit-config">(.*?)</script>~s', $html, $match), 'The bar is in the page.');
        $config = json_decode($match[1], true, flags: \JSON_THROW_ON_ERROR);
        self::assertIsArray($config);
        self::assertIsArray($config['objects'] ?? null);
        self::assertArrayHasKey('plugin', $config);
        self::assertIsArray($config['labels'] ?? null);

        /** @var array{objects: list<array{id: string, name: string}>, plugin: array<string, mixed>|null, labels: array<string, string>} $config */
        return $config;
    }
}
