<?php

/*
 * SPDX-License-Identifier: MIT
 */

declare(strict_types=1);

namespace Frootbox\Backend\Http\Pages;

use Frootbox\Backend\View\BackendView;
use Frootbox\Core\Action\AccessDeniedException;
use Frootbox\Core\Action\Runner;
use Frootbox\Core\Language\Languages;
use Frootbox\Core\Page\ShowPageChanges;
use Frootbox\Core\Page\ShowPageTree;
use Frootbox\Database\EntityNotFoundException;
use Psr\Http\Message\ResponseInterface;
use Psr\Http\Message\ServerRequestInterface;
use Psr\Http\Server\RequestHandlerInterface;

/**
 * What publishing a page would change (decision 0395): the published
 * state against the draft, by language, block and field.
 */
final readonly class PageChangesHandler implements RequestHandlerInterface
{
    public function __construct(
        private BackendView $view,
        private Runner $runner,
        private Languages $languages,
    ) {}

    public function handle(ServerRequestInterface $request): ResponseInterface
    {
        $user = $this->view->user();

        if (null === $user) {
            return $this->view->requireUser($request) ?? $this->view->redirect('/');
        }

        $tree = PageTree::of($this->runner->ask(new ShowPageTree()), $this->languages);
        $id = $request->getAttribute('id');
        \assert(\is_string($id));

        if (!$tree->has($id)) {
            throw EntityNotFoundException::for('pages', $id);
        }

        if (!$tree->inside($id)) {
            throw AccessDeniedException::forPermission('page.show', $user);
        }

        $query = $request->getQueryParams();
        $language = \is_string($query['language'] ?? null) && $this->languages->has($query['language']) ? $query['language'] : null;
        $default = $this->languages->default();

        return $this->view->render($request, '@backend/pages/changes.twig', [
            'row' => $tree->row($id),
            'id' => $id,
            'changes' => $this->runner->ask(new ShowPageChanges($id, $language)),
            'languages' => $this->languages->all(),
            'language' => $language,
            // The draft at its address on this host, like in the sitemap (decision 0119).
            'edit' => null === $default->domain ? $default->path($tree->path($id, $default->code)) : null,
        ]);
    }
}
