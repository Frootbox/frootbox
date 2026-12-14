<?php

/*
 * SPDX-License-Identifier: MIT
 */

declare(strict_types=1);

namespace Frootbox\Backend\View;

use Frootbox\Backend\BackendExtension;
use Frootbox\Backend\Design\Design;
use Frootbox\Backend\Http\Access\AccessHandler;
use Frootbox\Backend\Http\Pages\PageTree;
use Frootbox\Backend\Security\Csrf;
use Frootbox\Core\Action\AccessDeniedException;
use Frootbox\Core\Action\Runner;
use Frootbox\Core\Ai\ShowAiStatus;
use Frootbox\Core\Asset\PublicAssets;
use Frootbox\Core\Component\Option;
use Frootbox\Core\Config\Config;
use Frootbox\Core\Design\DesignPage;
use Frootbox\Core\Field\Types\HtmlType;
use Frootbox\Core\I18n\Translator;
use Frootbox\Core\Language\Direction;
use Frootbox\Core\Language\Languages;
use Frootbox\Core\Media\ListMedia;
use Frootbox\Core\Media\ListMediumUsages;
use Frootbox\Core\Media\UploadReceiver;
use Frootbox\Core\Navigation\Definitions;
use Frootbox\Core\Navigation\ListNavigations;
use Frootbox\Core\ObjectField\MarkedObjects;
use Frootbox\Core\Page\EditMode;
use Frootbox\Core\Page\PageDetails;
use Frootbox\Core\Page\PageStatus;
use Frootbox\Core\Page\RestrictedFields;
use Frootbox\Core\Page\ShowPage;
use Frootbox\Core\Page\ShowPageTree;
use Frootbox\Core\Plugin\Editable;
use Frootbox\Core\Plugin\PluginPlace;
use Frootbox\Core\Plugin\Plugins;
use Frootbox\Core\Plugin\SpaceScopes;
use Frootbox\Core\Routing\Router;
use Frootbox\Core\Site\ShowProtection;
use Frootbox\Core\Site\ShowSite;
use Frootbox\Core\Theme\TextSize;
use Frootbox\Core\Theme\Theme;
use Frootbox\Core\Theme\ThemeChain;
use Frootbox\Core\Url\Urls;
use Frootbox\Core\View\BuildingHead;
use Frootbox\RichText\Html;

/**
 * Puts the editor bar into pages of the website for users who may see
 * pages (decisions 0119, 0137): its data as JSON, the tokens of the
 * backend for its shadow DOM, a small rule without a layer for the
 * marked places and the script edit.js, which brings Lit along. Guests
 * get nothing of it.
 */
final readonly class EditorBar
{
    public const string SCRIPT = BackendExtension::ROOT . '/assets/build/edit.js';

    public const string CONFIG = 'fb-edit-config';

    /**
     * Without a layer, so it counts above all layers of the theme. The
     * outlines and labels are drawn by the bar, not here.
     */
    private const string PAGE_CSS = 'fb-field,fb-area,fb-list,[data-fb-field]{outline:none}'
        . 'fb-field[data-fb-type="richtext"],fb-field[data-fb-type="table"],fb-field[data-fb-type="html"],fb-area,fb-list{display:block}'
        . 'fb-field[data-fb-type="html"]{cursor:pointer}'
        . 'fb-area[data-fb-empty],fb-list[data-fb-empty]{display:grid;place-items:center;min-block-size:4rem;cursor:pointer}'
        . 'fb-area[data-fb-empty]::before,fb-list[data-fb-empty]::before{content:attr(data-fb-hint);opacity:.6;font:inherit}'
        . 'fb-missing{display:block;padding:1rem;border:1px dashed currentColor;opacity:.7}'
        . '[data-fb-hidden]{opacity:.45}'
        . '[data-fb-field][contenteditable]{cursor:text}'
        // A file dragged over an image, video or file field, and the field while it uploads (decision 0420).
        . '[data-fb-field][data-fb-empty]{cursor:pointer}'
        . '[data-fb-field][data-fb-dropping] :is(img,video){outline:3px solid Highlight;outline-offset:-3px}'
        . '[data-fb-field][data-fb-uploading] :is(img,video){opacity:.5}'
        . '[data-fb-field]:empty::before{content:attr(data-fb-label);opacity:.5}'
        . '[data-fb-field][data-fb-placeholder]:empty::before{content:attr(data-fb-placeholder)}'
        . '.ProseMirror{white-space:pre-wrap;overflow-wrap:break-word}'
        . '.ProseMirror-hideselection *::selection{background:transparent}'
        . '.ProseMirror :is(td,th)>p{margin:0}'
        . '.ProseMirror .selectedCell{background-color:color-mix(in srgb,Highlight 30%,transparent)}';

    public function __construct(
        private TwigExtension $permissions,
        private BackendView $view,
        private Runner $runner,
        private EditMode $mode,
        private Design $design,
        private Csrf $csrf,
        private Router $router,
        private Translator $translator,
        private Languages $languages,
        private PublicAssets $public,
        private MarkedObjects $marked,
        private Config $config,
        private Definitions $definitions,
        private ThemeChain $themes,
        private RestrictedFields $restricted,
        private Plugins $plugins,
        private Urls $urls,
    ) {}

    public function __invoke(BuildingHead $event): void
    {
        if (null === $this->view->user() || !$this->permissions->can('page.show')) {
            return;
        }

        $id = null !== $event->target && $event->target->isPage() ? $event->target->id : null;
        $page = null === $id ? null : $this->page($id, $event->head->language, $event->request->getUri()->getHost() . (null === $event->request->getUri()->getPort() ? '' : ':' . $event->request->getUri()->getPort()));
        $config = [
            'editing' => $this->mode->active(),
            'marking' => $this->mode->marking(),
            'csrf' => $this->csrf->token($event->request),
            // Unsaved changes stay in the browser by person (decision 0330).
            'user' => $this->view->user()->id,
            'actions' => substr($this->router->path('backend.action', ['name' => 'x']), 0, -1),
            'queries' => substr($this->router->path('backend.query', ['name' => 'x']), 0, -1),
            'language' => $event->head->language,
            // The bar follows the language of the backend, not of the page (decision 0133).
            'ui' => ['language' => $this->translator->language(), 'direction' => Direction::of($this->translator->language())->value],
            'toggle' => $this->router->path('backend.edit-mode'),
            // "You" at the end of the menu "More" (decision 0347).
            'account' => $this->router->path('backend.account'),
            'logout' => $this->router->path('backend.logout'),
            'pages' => $this->router->path('backend.pages'),
            // The search of the backend (decision 0217).
            'search' => ['src' => $this->router->path('backend.search'), 'labels' => $this->searchLabels()],
            // The help about editing (decision 0218).
            'help' => $this->help(),
            'uploads' => $this->router->path('backend.uploads'),
            // Files go in parts of this size (decision 0177).
            'uploadPart' => UploadReceiver::partBytes(),
            'mayUpload' => $this->permissions->can('media.create'),
            'mayReplace' => $this->permissions->can('media.replace'),
            'mayUpdateMedia' => $this->permissions->can('media.update'),
            // Raw HTML needs a permission of its own, everywhere or in the branch of this page (decision 0403).
            'mayEditHtml' => $this->restricted->may(HtmlType::PERMISSION, $id),
            // Whether the AI is there for the person, asked only while editing (decision 0430).
            'ai' => $this->mode->active() && $this->ai(),
            'site' => $this->site(),
            // The navigations of the theme, changed on the website (decision 0349).
            'navigations' => $this->navigations($event->head->language),
            'design' => $this->permissions->can('design.update') ? ['publish' => $this->permissions->can('design.publish'), 'discard' => $this->permissions->can('design.discard')] : null,
            'tokens' => $this->design->hostCss(),
            // Preview links and password protection (decisions 0152 and 0153).
            'preview' => $this->permissions->can('preview.create') ? ['durations' => $this->durations(), 'manage' => $this->permissions->can('preview.list') ? $this->router->path('backend.access') : null] : null,
            'access' => $this->permissions->can('preview.list') ? $this->router->path('backend.access') : null,
            'protection' => $this->runner->ask(new ShowProtection())->on,
            // Comments of the page (decision 0156).
            'comments' => $this->permissions->can('comment.list') ? ['resolve' => $this->permissions->can('comment.resolve'), 'delete' => $this->permissions->can('comment.delete')] : null,
            'page' => $page,
            // The history of a block (decision 0174).
            'history' => null === $id || null === $page ? null : [
                'screen' => $this->router->path('backend.pages.history', ['id' => $id]),
                'names' => HistoryNames::translated($this->translator->get(...)),
            ],
            // The design page of the core is no page one changes (decision 0207).
            'designPage' => true === $event->request->getAttribute(DesignPage::class),
            'media' => null === $id || null === $page ? null : $this->media($id),
            // Objects whose further fields the page marked (decision 0241).
            'objects' => null === $page ? [] : $this->objects(),
            // The objects of the plugin the page shows, edited at its block (decision 0412).
            'plugin' => null === $page ? null : $this->plugin($page['plugin'], $event->head->language),
            // The text sizes of the theme for paragraphs of rich text (decision 0397).
            'textSizes' => $this->textSizes(),
            // The widths of the preview by screen; "preview" are the preview links (decision 0410).
            'screens' => $this->themes->preview(),
            'labels' => $this->labels(),
        ];

        $json = json_encode($config, \JSON_THROW_ON_ERROR | \JSON_UNESCAPED_SLASHES | \JSON_UNESCAPED_UNICODE | \JSON_HEX_TAG | \JSON_HEX_AMP);
        $event->head->add('<script type="application/json" id="' . self::CONFIG . '">' . $json . '</script>');

        if ($this->mode->active()) {
            $event->head->add('<style>' . self::PAGE_CSS . $this->partCss() . '</style>');
        }

        $event->head->add('<script type="module" src="' . Html::escape($this->public->versioned(self::SCRIPT)) . '"></script>');
    }

    /**
     * Whether the AI writes for the person: a provider set up, the
     * permission ai.use and the limit not reached (decision 0296).
     */
    private function ai(): bool
    {
        try {
            return $this->runner->ask(new ShowAiStatus())->available;
        } catch (AccessDeniedException) {
            return false;
        }
    }

    /**
     * Names for the empty parts of fields while editing, e.g. the caption
     * of an image (decision 0203).
     */
    private function partCss(): string
    {
        $css = '';

        // The caption and copyright of an image (decision 0203), the eyebrow and subline of a heading (decision 0415).
        foreach (['caption' => 'Caption', 'copyright' => 'Copyright', 'eyebrow' => 'Eyebrow', 'subline' => 'Subline'] as $part => $label) {
            $css .= \sprintf('[data-fb-field][data-fb-part="%s"]:empty::before{content:"%s"}', $part, addcslashes($this->translator->get($label), '"\\'));
        }

        return $css;
    }

    /**
     * The page as the bar shows it, null if the user may not see it.
     *
     * @return array<string, mixed>|null
     */
    private function page(string $id, string $language, string $host): ?array
    {
        try {
            $details = $this->runner->ask(new ShowPage($id));
            $tree = PageTree::of($this->runner->ask(new ShowPageTree()), $this->languages);
        } catch (AccessDeniedException) {
            return null;
        }

        $draft = null !== $details->draft;

        // Parents that were never published go online together with the page.
        $offline = $tree->has($id) ? array_values(array_filter($tree->ancestors($id), static fn(string $ancestor): bool => !$tree->row($ancestor)['online'])) : [];
        $publish = [...$offline, $id];

        // Where the switch leads: the draft at its address, visitors to the published one.
        $path = $tree->has($id) ? $tree->path($id, $language) : '';
        $start = $tree->has($id) && $tree->row($id)['start'];
        $draftUrl = $this->languages->has($language) && ('' !== $path || $start) ? $this->languages->get($language)->path($path) : null;
        $mayPublish = $this->permissions->can('page.publish', ['ids' => $publish]);
        $mayDiscard = $this->permissions->can('page.discard', ['id' => $id]);

        return [
            'id' => $id,
            'status' => $details->status->value,
            'locked' => null !== $details->visibility->lockedBy,
            // Visitors need a password (decision 0358).
            'protected' => null !== $details->visibility->protectedBy,
            // For the bounds of its lists (decision 0145).
            'layout' => ($details->draft ?? $details->published)?->layout,
            'publish' => $publish,
            'offlineParents' => array_map(static fn(string $ancestor): string => $tree->row($ancestor)['title'], $offline),
            // Whether the buttons come once a change makes a draft.
            'mayPublish' => $mayPublish,
            'mayDiscard' => $mayDiscard,
            'canPublish' => $draft && $mayPublish,
            'canDiscard' => $draft && $mayDiscard,
            'published' => PageStatus::Draft !== $details->status,
            'backend' => $this->router->path('backend.pages.show', ['id' => $id]),
            'draftUrl' => $draftUrl,
            'visitorUrl' => $details->urls[$language] ?? null,
            // The panel "Page" (decision 0347).
            'settings' => $tree->has($id) ? $this->settings($id, $details, $tree, $host) : null,
            // The space of a plugin the page shows (decision 0232).
            'plugin' => ($details->draft ?? $details->published)?->plugin?->toArray(),
        ];
    }

    /**
     * The plugin whose objects are edited at its block (decision 0412):
     * the words for a new one, the forms of the backend and the entries
     * of the space with what the user may do with each. Null if the page
     * shows no such plugin.
     *
     * @param mixed $place The space of the plugin as the page config has it
     *
     * @return array<string, mixed>|null
     */
    private function plugin(mixed $place, string $language): ?array
    {
        $place = PluginPlace::fromArray($place);
        $plugin = null === $place ? null : $this->plugins->get($place->type);

        if (null === $place || !$plugin instanceof Editable) {
            return null;
        }

        $type = $place->type;
        $editing = $plugin->editing();
        $entries = [];

        foreach ($plugin->entries($place->space, $language) as $entry) {
            $entries[] = [
                'id' => $entry->id,
                'title' => $entry->title,
                'draft' => $entry->draft,
                'published' => $entry->published,
                'url' => $entry->published ? $this->urls->href($type . ':' . $entry->id, $language) : null,
                'edit' => $this->router->path($editing->editRoute, [$editing->parameter => $entry->id]),
                'publish' => $entry->draft && $this->permissions->can($type . '.publish', ['ids' => [$entry->id]]),
                'discard' => $entry->draft && $this->permissions->can($type . '.discard', ['id' => $entry->id]),
                'unpublish' => $entry->published && $this->permissions->can($type . '.unpublish', ['id' => $entry->id]),
                'delete' => $this->permissions->can($type . '.delete', ['id' => $entry->id]),
            ];
        }

        return [
            'type' => $type,
            'space' => $place->space,
            'label' => $this->translator->get($plugin->label()),
            'block' => $plugin->block(),
            'create' => $this->permissions->canWithin($type . '.create', (string) SpaceScopes::space($type, $place->space)) ? $this->translator->get($editing->create) : null,
            'new' => $this->router->path($editing->newRoute) . '?space=' . rawurlencode($place->space),
            'entries' => $entries,
        ];
    }

    /**
     * What the panel "Page" needs beyond page.show (decision 0347): the
     * languages with the address of the parent in front, the address of
     * each version in the editing mode and what the user may change.
     *
     * @return array<string, mixed>
     */
    private function settings(string $id, PageDetails $details, PageTree $tree, string $host): array
    {
        $data = $details->draft ?? $details->published;
        $parentId = $tree->parentId($id);
        $languages = [];

        foreach ($this->languages->all() as $language) {
            $parent = null === $parentId ? '' : $tree->path($parentId, $language->code);
            // The editing mode works on the host of the backend only, like the backend's link.
            $base = null === $language->domain ? rtrim($language->path($parent), '/') . '/' : null;

            $languages[] = [
                'code' => $language->code,
                'title' => $language->title,
                'direction' => $language->direction->value,
                // The name of the website in this language, as the head of the page has it (decision 0431).
                'site' => $language->name ?? $this->config->string('app.name', 'Frootbox'),
                'prefix' => (null === $language->domain ? $host : $language->domain) . rtrim($language->path($parent), '/') . '/',
                'base' => $base,
                'exists' => isset($data?->translations[$language->code]),
                'url' => isset($data?->translations[$language->code]) && null === $language->domain ? $language->path($tree->path($id, $language->code)) : null,
            ];
        }

        $visibility = $details->visibility;
        $above = static fn(?string $by): ?string => null === $by || $by === $id || !$tree->has($by) ? null : $tree->row($by)['title'];

        return [
            'start' => $tree->row($id)['start'],
            'editable' => $this->permissions->can('page.update', ['id' => $id]),
            'default' => $this->languages->default()->code,
            // As the head of the page has it, for the placeholder of the title for search engines.
            'site' => $this->config->string('app.name', 'Frootbox'),
            'languages' => $languages,
            // Exclusions that come from a page above, by its title (decision 0117).
            'inherited' => ['searchEngines' => $above($visibility->excludedFromSearchEnginesBy), 'siteSearch' => $above($visibility->excludedFromSiteSearchBy)],
        ];
    }

    /**
     * The media the page uses that have a draft (decision 0147), each with
     * how many published places elsewhere it changes, and what the user may
     * do with them; null without the right to see the media library.
     *
     * @return array{drafts: list<array{id: string, name: string, elsewhere: int}>, publish: bool, discard: bool}|null
     */
    private function media(string $id): ?array
    {
        if (!$this->permissions->can('media.list')) {
            return null;
        }

        $drafts = [];

        foreach ($this->runner->ask(new ListMedia(changed: true, pageId: $id, perPage: 200))->items as $medium) {
            $elsewhere = 0;

            foreach ($this->runner->ask(new ListMediumUsages($medium->id)) as $usage) {
                if ($usage->published && !('page' === $usage->type && $usage->id === $id)) {
                    ++$elsewhere;
                }
            }

            $drafts[] = ['id' => $medium->id, 'name' => $medium->fileName, 'elsewhere' => $elsewhere];
        }

        return ['drafts' => $drafts, 'publish' => $this->permissions->can('media.publish'), 'discard' => $this->permissions->can('media.discard')];
    }

    /**
     * The objects whose further fields the page marked for editing, e.g.
     * the article on its detail page (decision 0241): whether each has a
     * draft and what the user may do with it.
     *
     * @return list<array{target: string, type: string, id: string, name: string, draft: bool, publish: bool, discard: bool}>
     */
    private function objects(): array
    {
        $objects = [];

        foreach ($this->marked->all() as $object) {
            $label = $this->translator->get($object['label']);

            $objects[] = [
                'target' => $object['type'] . ':' . $object['id'],
                'type' => $object['type'],
                'id' => $object['id'],
                'name' => '' === $object['title'] ? $label : $this->translator->get('{type} "{title}"', ['type' => $label, 'title' => $object['title']]),
                'draft' => $object['draft'],
                'publish' => $this->permissions->can($object['type'] . '.publish', ['ids' => [$object['id']]]),
                'discard' => $this->permissions->can($object['type'] . '.discard', ['id' => $object['id']]),
            ];
        }

        return $objects;
    }

    /**
     * The fields of the website (decision 0128): whether they have a draft
     * and what the user may do with it, null without the right to change
     * them.
     *
     * @return array{draft: bool, publish: bool, discard: bool}|null
     */
    private function site(): ?array
    {
        if (!$this->permissions->can('site.update-field')) {
            return null;
        }

        return [
            'draft' => $this->runner->ask(new ShowSite())->draft,
            'publish' => $this->permissions->can('site.publish'),
            'discard' => $this->permissions->can('site.discard'),
        ];
    }

    /**
     * @return list<array{name: string, label: string}>
     */
    private function textSizes(): array
    {
        $themes = array_map(static fn(Theme $theme): string => $theme->name, $this->themes->themes);

        // Labels from the manifest of a theme, so its texts count (decision 0172).
        return array_values(array_map(fn(TextSize $size): array => ['name' => $size->name, 'label' => $this->translator->label($size->label, $themes)], $this->themes->textSizes()));
    }

    /**
     * The navigations of the theme with their drafts and options, the
     * languages whose items the page shows and what the user may do; null
     * without the right to change them (decision 0349).
     *
     * @return array{list: list<array{name: string, title: string, depth: int, draft: bool, options: list<array{name: string, type: string, label: string, choices: list<array{value: string, label: string}>}>}>, chain: list<string>, languages: array<string, string>, publish: bool, discard: bool, screen: string}|null
     */
    private function navigations(string $language): ?array
    {
        if (!$this->permissions->can('navigation.update')) {
            return null;
        }

        $list = [];
        $themes = array_map(static fn(Theme $theme): string => $theme->name, $this->themes->themes);

        foreach ($this->runner->ask(new ListNavigations()) as $details) {
            $definition = $this->definitions->get($details->name);
            $list[] = [
                'name' => $details->name,
                'title' => $details->title,
                'depth' => $details->depth,
                'draft' => null !== $details->draft,
                'options' => null === $definition ? [] : array_values(array_map(fn(Option $option): array => [
                    'name' => $option->name,
                    'type' => $option->type,
                    // Labels from the manifest of a theme, so its texts count (decision 0172).
                    'label' => $this->translator->label($option->label, $themes),
                    'choices' => array_map(fn(int|string $value, string $label): array => ['value' => (string) $value, 'label' => $this->translator->label($label, $themes)], array_keys($option->choices), $option->choices),
                ], $definition->options)),
            ];
        }

        $languages = [];

        foreach ($this->languages->all() as $entry) {
            $languages[$entry->code] = $entry->title;
        }

        return [
            'list' => $list,
            'chain' => $this->languages->has($language) ? $this->languages->contentLanguages($language) : [$language],
            'languages' => $languages,
            'publish' => $this->permissions->can('navigation.publish'),
            'discard' => $this->permissions->can('navigation.discard'),
            'screen' => $this->router->path('backend.navigations'),
        ];
    }

    /**
     * How long a new preview link works, 14 days chosen.
     *
     * @return list<array{value: string, label: string, selected: bool}>
     */
    private function durations(): array
    {
        return array_map(fn(array $duration): array => [
            'value' => $duration['value'],
            'label' => $this->translator->get(['{count} day', '{count} days'], ['count' => $duration['days']]),
            'selected' => $duration['selected'],
        ], AccessHandler::durations());
    }

    /**
     * The help page about editing on the website for <fb-help>, if there is one.
     *
     * @return array{src: string, base: string, labels: array<string, string>}|null
     */
    private function help(): ?array
    {
        $link = HelpLink::find($this->runner, $this->router, 'screen:edit-mode');

        return null === $link ? null : ['src' => $link->url, 'base' => $this->router->path('backend.help'), 'labels' => HelpLink::labels($this->translator)];
    }

    /**
     * The texts of <fb-search>, as the macro ui.search gives them.
     *
     * @return array<string, string>
     */
    private function searchLabels(): array
    {
        $t = $this->translator->get(...);

        return [
            'search' => $t('Search'),
            'placeholder' => $t('Search pages, media, users …'),
            'close' => $t('Close'),
            'searching' => $t('Searching …'),
            'none' => $t('Nothing found for “{q}”.'),
            'found' => $t('{count} hits'),
            'failed' => $t('The search did not answer. Try again.'),
            'all' => $t('Show all hits'),
            'hint' => $t('↑ ↓ to choose, ↵ to open, Esc to close'),
        ];
    }

    /**
     * @return array<string, string|array<string, string>> Texts by key, the names of the system fonts by font
     */
    private function labels(): array
    {
        $t = $this->translator->get(...);

        return [
            'bar' => $t('Editor bar'),
            'edit' => $t('Edit'),
            'status' => $t('Status'),
            'published' => $t('Published'),
            'draft' => $t('Draft'),
            'changed' => $t('Pending changes'),
            'locked' => $t('Locked for visitors'),
            'protectedPage' => $t('Visitors need a password for this page.'),
            'readOnly' => $t('You may not change this page.'),
            'designPage' => $t('Every element of the website, in the draft.'),
            'publish' => $t('Publish'),
            'publishDone' => $t('The page is published.'),
            'changesPublished' => $t('The changes are published.'),
            'mediaElsewhere' => $t('Also changes {images} on other published pages.'),
            'mediaStayOpen' => $t('The page is published. The changes to {images} stay open: you may not publish images.'),
            'objectsStayOpen' => $t('The page is published. The changes to {objects} stay open: you may not publish them.'),
            'offlineParents' => $t('These pages above it are not online yet and are published with it: {pages}.'),
            'discard' => $t('Discard the draft'),
            'discardConfirm' => $t('Discard the draft?'),
            'discardYes' => $t('Discard'),
            'cancel' => $t('Cancel'),
            'discardDone' => $t('The draft is discarded.'),
            'showAll' => $t('Show all places'),
            'backend' => $t('Open in the backend'),
            'more' => $t('More options'),
            'thisPage' => $t('This page'),
            'website' => $t('Website'),
            'share' => $t('Share a preview …'),
            'shareTitle' => $t('Share a preview'),
            'shareNote' => $t('Note (optional)'),
            'shareNotePlaceholder' => $t('for Ms Miller'),
            'shareNoteHint' => $t('Who the link is for, so you know it again in the list.'),
            'shareDays' => $t('Works for'),
            'shareHint' => $t('The link shows the whole website with all drafts, without the editor bar. Whoever has it can pass it on. Revoke it when it is no longer needed.'),
            'shareCreate' => $t('Create the link'),
            'shareReady' => $t('The preview link is ready'),
            'shareLink' => $t('Preview link'),
            'shareCopy' => $t('Copy link'),
            'shareCopied' => $t('The link is copied.'),
            'shareDone' => $t('Done'),
            'shareManage' => $t('All preview links'),
            'access' => $t('Access and preview links'),
            'protectedSite' => $t('The website is password protected. Visitors need the password, search engines stay out.'),
            'collapse' => $t('Collapse the editor bar'),
            'expand' => $t('Show the editor bar'),
            'failed' => $t('The server cannot be reached. Check the connection and try again.'),
            'saving' => $t('Saving …'),
            'saved' => $t('Saved'),
            'error' => $t('Error'),
            'showError' => $t('Show what went wrong'),
            'explainStatus' => $t('What does that mean?'),
            'explainPublished' => $t('Visitors see exactly this version.'),
            'explainChanged' => $t('Visitors still see the published version until you publish.'),
            'explainDraft' => $t('The page is not online yet. Visitors see it once you publish it.'),
            'allSaved' => $t('All changes are saved.'),
            'oneProblem' => $t('One field still needs something.'),
            'problems' => $t('{count} fields still need something.'),
            'firstProblem' => $t('Go to the first one'),
            'nothingToUndo' => $t('Nothing to undo yet'),
            'allPublished' => $t('Everything is published'),
            'undo' => $t('Undo'),
            'reload' => $t('Load again'),
            'oneUnsaved' => $t('One change from your last visit was not saved.'),
            'unsaved' => $t('{count} changes from your last visit were not saved.'),
            'unsavedChanged' => $t('changed since'),
            'restoreUnsaved' => $t('Save them now'),
            'forgetUnsaved' => $t('Discard'),
            'keptUnsaved' => $t('This browser keeps your change and offers it again when you load the page.'),
            'formatting' => $t('Formatting'),
            'bold' => $t('Bold'),
            'italic' => $t('Italic'),
            'textStyle' => $t('Text style'),
            'textStyleHint' => $t('Text or heading. Also with Ctrl+Alt+0 to 3, or #, ## and ### at the start of a line.'),
            'normalText' => $t('Normal text'),
            'heading' => $t('Heading'),
            'subheading' => $t('Subheading'),
            'smallHeading' => $t('Small heading'),
            // The panel "Outline" (decision 0129).
            'outline' => $t('Outline'),
            'outlineHint' => $t('Each heading gets its level from where it stands. A click goes there.'),
            'outlineEmpty' => $t('This page has no headings yet.'),
            'outlineFailed' => $t('The outline could not be loaded.'),
            'outlineLevel' => $t('Heading level {level}'),
            'outlineAdjusted' => $t('Its level is adjusted so no level is skipped.'),
            'outlineFixed' => $t('The template writes this level.'),
            'outlineSkips' => $t('Skips a level.'),
            'outlineSecondMain' => $t('A second main heading.'),
            'outlineAdded' => $t('The page has no main heading of its own. Screen readers get its title as an invisible one at the start.'),
            'bulletList' => $t('List'),
            'orderedList' => $t('Numbered list'),
            'quote' => $t('Quote'),
            'otherDirection' => $t('Other writing direction'),
            // Alignment of paragraphs and headings (decision 0426).
            'alignLeft' => $t('Align left'),
            'alignCenter' => $t('Align centered'),
            'alignRight' => $t('Align right'),
            'headerRow' => $t('Header row'),
            'headerColumn' => $t('Header column'),
            'rowsAndColumns' => $t('Rows and columns'),
            'rowAbove' => $t('Insert a row above'),
            'rowBelow' => $t('Insert a row below'),
            'columnBefore' => $t('Insert a column before'),
            'columnAfter' => $t('Insert a column after'),
            'deleteRow' => $t('Delete the row'),
            'deleteColumn' => $t('Delete the column'),
            'link' => $t('Link'),
            'linkText' => $t('Text'),
            'linkTarget' => $t('Address or page'),
            'linkHint' => $t('Search for a page or enter an address such as https://example.com.'),
            'linkPage' => $t('Page'),
            'noPages' => $t('No page found.'),
            // A link to a file of the media library (decision 0383).
            'linkFile' => $t('File'),
            'linkChooseFile' => $t('Link to a file'),
            'newWindow' => $t('Open in a new window'),
            'apply' => $t('Apply'),
            'removeLink' => $t('Remove the link'),
            'editLink' => $t('Edit the link'),
            // Raw HTML in a dialog (decision 0403).
            'html' => $t('HTML'),
            'editHtml' => $t('Edit the HTML'),
            'htmlHint' => $t('The HTML appears on the page as entered. Scripts and frames in it run for every visitor without asking for consent.'),
            'htmlLocked' => $t('Only people with the permission to edit raw HTML may change it.'),
            'removeHtml' => $t('Remove the HTML'),
            'openLink' => $t('Open the link'),
            'openLinkHint' => $t('Open the link, also with Ctrl-click or Cmd-click on it'),
            'fieldTools' => $t('Field {field}'),
            // The panel "Page" (decision 0347).
            'page' => $t('Page'),
            'preview' => $t('Preview'),
            'previewHint' => $t('Show the page as wide as a tablet or a phone, and edit it there'),
            'previewDesktop' => $t('Desktop'),
            'previewTablet' => $t('Tablet'),
            'previewPhone' => $t('Smartphone'),
            'previewWidth' => $t('%width% pixels wide'),
            'previewLeave' => $t('Leave the preview'),
            'previewFrame' => $t('The page in the preview'),
            'pageTitle' => $t('Settings of the page'),
            'pageGeneral' => $t('General'),
            'pageName' => $t('Title'),
            'pageAddress' => $t('Address'),
            'pageStartAddress' => $t('The start page has no address of its own.'),
            'pageAddressHint' => $t('If the address changes, the old one redirects to the new one.'),
            'pageSeoTitle' => $t('Title for search engines'),
            'pageSeoTitleHint' => $t('Replaces the whole title in search results and when sharing, the name of the website is not added. About 60 characters fit.'),
            'pageDescription' => $t('Description for search engines'),
            'pageDescriptionHint' => $t('Search engines often show it below the title. 50 to 160 characters fit best.'),
            'pageSave' => $t('Save'),
            'pageDraftNote' => $t('Changes go into the draft. Visitors see them after publishing.'),
            'pageReadOnly' => $t('You may only look at the settings of this page.'),
            'pageLanguages' => $t('Languages'),
            'pageThisLanguage' => $t('This language'),
            'pageAvailable' => $t('Available'),
            'pageNoVersion' => $t('No version yet'),
            'pageOpenVersion' => $t('Open the version in {language}'),
            'pageAddVersion' => $t('Add the version in {language}'),
            'pageVisibility' => $t('Visibility'),
            'pageSearchEngines' => $t('Search engines'),
            'pageSiteSearch' => $t('Search on the website'),
            'pageInclude' => $t('Include'),
            'pageLeaveOut' => $t('Leave out this page'),
            'pageLeaveOutBranch' => $t('Leave out this page and its subpages'),
            'pageInherited' => $t('Left out anyway through {page} above.'),
            'pageSearchEnginesHint' => $t('Left out pages tell search engines not to list them.'),
            'pageSiteSearchHint' => $t('Applies as soon as a search module is installed.'),
            'pageAllSettings' => $t('All settings in the backend'),
            'pageShowProblem' => $t('Show in “Page”'),
            // The panel "Navigation" (decision 0349).
            'navigations' => $t('Navigations'),
            'navEdit' => $t('Edit {navigation}'),
            'navItems' => $t('Items'),
            'navEmpty' => $t('No items yet'),
            'navAdd' => $t('Add an item'),
            'navFallback' => $t('{language} has no items of its own and shows those in {source}.'),
            'navCopy' => $t('Own items for {language}'),
            'navDraftNote' => $t('Changes go into the draft. Visitors see them after publishing.'),
            'navBackend' => $t('Edit in the backend'),
            'navEditItem' => $t('Edit {item}'),
            'navUp' => $t('Move {item} up'),
            'navDown' => $t('Move {item} down'),
            'navOutdent' => $t('Move {item} one level up'),
            'navIndent' => $t('Move {item} below the item before'),
            'navRemove' => $t('Remove {item}'),
            'navItemIn' => $t('Item in {language}'),
            'navNewItemIn' => $t('New item in {language}'),
            'navKind' => $t('Kind'),
            'navKinds' => ['target' => $t('Page'), 'url' => $t('Link'), 'anchor' => $t('Anchor'), 'phone' => $t('Phone'), 'email' => $t('E-mail'), 'heading' => $t('Heading'), 'pages' => $t('Subpages')],
            'navKindChoices' => ['target' => $t('Page'), 'url' => $t('Link to an address'), 'anchor' => $t('Anchor on a page'), 'phone' => $t('Phone number'), 'email' => $t('E-mail address'), 'heading' => $t('Heading without a link'), 'pages' => $t('Subpages of a page')],
            'navPage' => $t('Page'),
            'navThisPage' => $t('This page'),
            'navMissingPage' => $t('Missing page'),
            'navSubpagesOf' => $t('Subpages of {page}'),
            'navAddress' => $t('Address'),
            'navAnchor' => $t('Anchor'),
            'navAnchorHint' => $t('The id of an element on the page, without #.'),
            'navPhone' => $t('Phone number'),
            'navEmail' => $t('E-mail address'),
            'navLevels' => $t('Levels'),
            'navLevelsHint' => $t('How many levels of subpages are shown.'),
            'navText' => $t('Text'),
            'navTextHint' => $t('Needed for links, anchors and headings. Otherwise the title of the page or the number shows.'),
            'navDefault' => $t('Default'),
            'you' => $t('You'),
            'account' => $t('Your account'),
            'signOut' => $t('Sign out'),
            'design' => $t('Design'),
            'designTitle' => $t('Design of the website'),
            'designDraft' => $t('Only you see the changes until you publish them.'),
            'designLive' => $t('Visitors see this design.'),
            'designColors' => $t('Colours'),
            'designFonts' => $t('Fonts'),
            'designSizes' => $t('Sizes'),
            'designMore' => $t('More'),
            'designReset' => $t('Back to the value of the theme'),
            'designResetOf' => $t('Reset {token}'),
            'designHex' => $t('Hex value of {token}'),
            'designContrast' => $t('Only {ratio} : 1 against “{other}”. Text needs at least 4.5 : 1 to be easy to read.'),
            'designPublish' => $t('Publish the design'),
            'designDiscard' => $t('Discard the changes'),
            'designDiscardConfirm' => $t('Discard all changes to the design?'),
            'designIsPublished' => $t('The design is published.'),
            'designIsDiscarded' => $t('The changes to the design are discarded.'),
            'designNone' => $t('The theme has no settings for the design.'),
            'fontNames' => ['sans' => $t('Sans-serif'), 'serif' => $t('Serif'), 'rounded' => $t('Rounded'), 'mono' => $t('Monospace')],
            'chooseImage' => $t('Choose an image'),
            'mediaLibrary' => $t('Media'),
            'upload' => $t('Upload'),
            'uploading' => $t('Uploading {done} of {total} … {percent} %'),
            // Files dropped on a field (decision 0420).
            'dropImagesOnly' => $t('Only images go here.'),
            'dropVideosOnly' => $t('Only videos as MP4 or WebM go here.'),
            'dropDocumentsOnly' => $t('Only documents go here.'),
            'noMedia' => $t('No images yet. Upload the first one.'),
            'noMediaFound' => $t('Nothing found'),
            'alreadyInLibrary' => $t('“{name}” is already in the media library. The image there is used.'),
            'replaceWhere' => $t('The image here is used at other places as well. Should “{name}” replace it only here or everywhere?'),
            'replaceHere' => $t('Only here'),
            'replaceEverywhere' => $t('Everywhere ({count} places)'),
            'replacedInDraft' => $t('The new file counts everywhere. Visitors see it once the image is published.'),
            'replacedEverywhere' => $t('The new file counts everywhere.'),
            'loadMore' => $t('Show more'),
            'atThisPlace' => $t('At this place'),
            'pickImageFirst' => $t('Choose an image from the media library first.'),
            'pickVideoFirst' => $t('Choose a video from the media library first.'),
            'pickDocumentFirst' => $t('Choose a document from the media library first.'),
            'altHere' => $t('Alternative text'),
            'altHereHint' => $t('Leave it empty to use the text from the media library.'),
            'decorative' => $t('Decoration only'),
            'decorativeHint' => $t('The image says nothing the text does not, so screen readers skip it. Not for logos, linked images or pictures that carry information.'),
            'captionHere' => $t('Caption'),
            'copyrightHere' => $t('Copyright'),
            'copyrightExample' => $t('e.g. Anna Muster / image agency'),
            'copyrightHereHint' => $t('Leave it empty to use the copyright from the media library.'),
            'copyrightToMedium' => $t('Saved in the media library, it counts at every place that uses the image.'),
            'copyrightOnlyHere' => $t('Counts only at this place.'),
            'ai' => $t('AI'),
            'aiNone' => $t('Not made with AI'),
            'aiGenerated' => $t('Generated with AI'),
            'aiEdited' => $t('Edited with AI'),
            'aiHint' => $t('Saved in the media library. Images made or changed with AI show a small badge “AI” on the website.'),
            'removeImage' => $t('Remove the image'),
            'setFocusPoint' => $t('Set the focus point'),
            // The size an image should have for the field (decision 0416).
            'imageRecommended' => $t('Best {ratio}, at least {size}.'),
            'imageRecommendedWidth' => $t('At least {size} wide.'),
            'imageFits' => $t('This image fits.'),
            'imageCropped' => $t('This image is cut to {ratio} around its focus point.'),
            'imageTooSmall' => $t('This image is smaller and may look blurry.'),
            'focusPoint' => $t('Focus point'),
            'focusPosition' => $t('{x} % from the left, {y} % from the top'),
            'focusPointHint' => $t('Click where the image stays in view when a place cuts it. Saved in the media library, it counts at every place that uses the image.'),
            // Cropping at one place (decision 0427).
            'cropImage' => $t('Crop'),
            'wholeImage' => $t('Whole image'),
            'done' => $t('Done'),
            'croppedHere' => $t('Cropped at this place only, the image in the media library stays whole.'),
            'cropFrame' => $t('Part of the image'),
            'cropPosition' => $t('{x} % from the left, {y} % from the top, {width} % wide, {height} % high'),
            'cropHint' => $t('Drag the frame or its corners, or draw a new one. Arrow keys move it, with Shift they change its size. Counts only at this place.'),
            'cropHintRatio' => $t('Drag the frame or its corners, or draw a new one; it keeps the ratio {ratio} of this place. Arrow keys move it, with Shift they change its size. Counts only at this place.'),
            'clearField' => $t('Empty the field'),
            // Writing with the AI (decision 0430).
            'aiWriteField' => $t('Write with AI'),
            'aiWriteAt' => $t('Write with AI: {field}'),
            'aiCurrent' => $t('So far'),
            'aiSuggestion' => $t('Suggestion'),
            'aiEmptyField' => $t('The field is empty.'),
            'aiWriting' => $t('The AI is writing …'),
            'aiDiscard' => $t('Discard'),
            'aiAgain' => $t('Again'),
            'aiApply' => $t('Apply'),
            'aiTasks' => $t('What the AI should do'),
            'aiRephrase' => $t('Rephrase'),
            'aiShorten' => $t('Shorten'),
            'aiExpand' => $t('Expand'),
            'aiCorrect' => $t('Correct'),
            'aiTranslateFrom' => $t('Translate from'),
            'aiTranslate' => $t('Translate'),
            'aiInstruction' => $t('What should change?'),
            'aiInstructionEmpty' => $t('Notes on what the field should say'),
            'aiInstructionExample' => $t('For example: friendlier, name the opening hours'),
            'aiWrite' => $t('Write'),
            'aiCostHint' => $t('Every suggestion costs, also one you discard. Nothing is saved until you apply it.'),
            'aiAltText' => $t('Suggestion of the AI'),
            'aiSnippet' => $t('Title and description by the AI'),
            'aiSnippetDone' => $t('Suggested by the AI. Save to keep them.'),
            'eyebrow' => $t('Eyebrow'),
            'subline' => $t('Subline'),
            'textSize' => $t('Text size'),
            'normalSize' => $t('Normal size'),
            'imageChosen' => $t('Change the image'),
            'noImage' => $t('No image'),
            'chooseVideo' => $t('Choose a video'),
            'videoChosen' => $t('Change the video'),
            'removeVideo' => $t('Remove the video'),
            'noVideo' => $t('No video'),
            'noVideos' => $t('No videos yet. Upload the first one.'),
            'chooseDocument' => $t('Choose a document'),
            'documentChosen' => $t('Change the document'),
            'removeDocument' => $t('Remove the document'),
            'noDocument' => $t('No document'),
            'noDocuments' => $t('No documents yet. Upload the first one.'),
            'linkTextHere' => $t('Link text'),
            'linkTextHereHint' => $t('Leave it empty to use the title from the media library, else the file name.'),
            'chooseIcon' => $t('Choose a symbol'),
            'removeIcon' => $t('Remove the symbol'),
            'noIcon' => $t('No symbol'),
            'noChoice' => $t('None'),
            'icons' => $t('Symbols'),
            'noIcons' => $t('There are no symbols yet.'),
            'noIconFound' => $t('Nothing found'),
            'noOwnIcons' => $t('No own symbols yet. Upload an SVG graphic.'),
            'iconSet' => $t('Set'),
            'allIconSets' => $t('All sets'),
            'uploadSvg' => $t('Upload an SVG'),
            'notAnSvg' => $t('This is no SVG graphic. It is in the media library now.'),
            'videoTab' => $t('Video'),
            'posterTab' => $t('Poster image'),
            'videoHint' => $t('The description from the media library names the video for people who cannot see it.'),
            'posterHint' => $t('Shown before the video starts. Without one the browser shows the first picture of the video.'),
            'noPoster' => $t('No poster image'),
            'blockTools' => $t('Block {block}'),
            'parentBlock' => $t('Select the block around it'),
            'moveUp' => $t('Move up'),
            'moveDown' => $t('Move down'),
            'copyBlock' => $t('Copy the block'),
            'blockSettings' => $t('Settings of the block'),
            // The entries of a plugin at its block (decision 0412).
            'entryEdit' => $t('Edit'),
            'entryPublish' => $t('Publish'),
            'entryUnpublish' => $t('Take offline'),
            'entryDiscard' => $t('Discard the draft'),
            'entryDelete' => $t('Delete'),
            'entryDeleteConfirm' => $t('Delete “{title}”? Its versions stay.'),
            'entryDraft' => $t('Draft'),
            'entryChanged' => $t('Pending changes'),
            'entryOffline' => $t('Offline'),
            'entryUntitled' => $t('Without a title'),
            'noEntries' => $t('Nothing here yet.'),
            'entryFailed' => $t('That did not work. Try again.'),
            'formDialog' => $t('Changes are saved in the form. Closing reloads the page.'),
            'insertAbove' => $t('Insert a block at the top'),
            'insertBelow' => $t('Insert a block below'),
            'removeBlock' => $t('Delete the block'),
            'hideBlock' => $t('Hide the block from the website'),
            'showBlock' => $t('Show the block on the website again'),
            'hiddenBlock' => $t('hidden'),
            'blockHistory' => $t('History of the block'),
            'historyOf' => $t('History: {block}'),
            'noHistory' => $t('No changes yet.'),
            'historyFailed' => $t('The history cannot be loaded.'),
            'wholeHistory' => $t('Whole history in the backend'),
            'moreHistory' => $t('Older changes are in the backend.'),
            'before' => $t('Before:'),
            'after' => $t('After:'),
            'undone' => $t('Undone'),
            'system' => $t('System'),
            'unknown' => $t('Unknown'),
            'historyAdded' => $t('added'),
            'historyRemoved' => $t('removed'),
            'historyChanged' => $t('changed'),
            'removeConfirm' => $t('Delete "{block}"?'),
            'removeYes' => $t('Delete'),
            'addBlock' => $t('Insert a block'),
            'intoArea' => $t('Into: {area}'),
            'search' => $t('Search'),
            'loading' => $t('Loading …'),
            'noBlocks' => $t('No block fits here.'),
            'blockGroups' => $t('Groups'),
            // The groups of the core (decision 0148); those of extensions bring their title.
            'groups' => [
                'header' => $t('Headers'),
                'heading' => $t('Headings'),
                'text' => $t('Texts'),
                'media' => $t('Images and media'),
                'teaser' => $t('Teasers'),
                'callout' => $t('Callouts'),
                'list' => $t('Lists'),
                'form' => $t('Forms'),
                'structure' => $t('Structure'),
            ],
            'otherGroup' => $t('Other'),
            'siteGroup' => $t('For this website'),
            'allGroup' => $t('Show all'),
            'areaFull' => $t('The area "{area}" takes no more blocks.'),
            'settingsOf' => $t('Settings: {block}'),
            'close' => $t('Close'),
            'blockGone' => $t('The block is no longer there. Load the page again.'),
            'variant' => $t('Variant'),
            'options' => $t('Options'),
            'content' => $t('Content'),
            'noLink' => $t('No link'),
            'entry' => $t('Entry {number}'),
            'addEntry' => $t('Add an entry'),
            'emptyList' => $t('{list}: add an entry'),
            'removeEntry' => $t('Remove the entry'),
            'entryTools' => $t('Entry {number} of "{list}"'),
            'moveEarlier' => $t('Move forward'),
            'moveLater' => $t('Move back'),
            'insertEntry' => $t('Add an entry after it'),
            'entriesMin' => $t('The list needs at least {count} entries.'),
            'entriesMax' => $t('The list takes at most {count} entries.'),
            'noSettings' => $t('There is nothing to set for this block. Edit its content right on the page.'),
            // The tabs of the panel and the panel "Page structure" (decision 0410).
            'contentTab' => $t('Block content'),
            'appearance' => $t('Styling'),
            'structure' => $t('Page structure'),
            'structureHint' => $t('The areas and blocks of the page. A click goes to the block. Alt with the arrow keys moves it: up and down, right into the block above, left out of its block.'),
            'structureFailed' => $t('The structure could not be read.'),
            'structureEmpty' => $t('This page has no blocks yet.'),
            'structureArea' => $t('Area "{area}"'),
            'structureInsert' => $t('Insert a block into "{area}"'),
            'structureMoved' => $t('"{block}" is in "{area}" now, place {position} of {count}.'),
            'dragBlock' => $t('Move'),
            'dragBlockHint' => $t('Drag to move the block; Enter opens the page structure'),
            'elements' => $t('Blocks'),
            'elementsHint' => $t('Drag a block onto the page, or press Enter on it: it goes below the chosen block, else at the end of the page.'),
            'elementsNone' => $t('No block fits on this page.'),
            'elementsNowhere' => $t('This block fits nowhere on this page.'),
            ...PreviewNote::commentLabels($this->translator),
            'resolve' => $t('Mark as done'),
            'reopen' => $t('Open again'),
            'deleteThread' => $t('Delete thread'),
            'deleteThreadConfirm' => $t('Delete the thread with all replies?'),
            'doneBy' => $t('Marked as done by {name}.'),
            'guest' => $t('Preview link'),
        ];
    }
}
