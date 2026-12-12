<?php

/*
 * SPDX-License-Identifier: MIT
 */

declare(strict_types=1);

namespace Frootbox\Backend\Http\Pages;

use DateTimeImmutable;
use Frootbox\Backend\View\BackendView;
use Frootbox\Core\Action\Runner;
use Frootbox\Core\Config\Config;
use Frootbox\Core\Language\Languages;
use Frootbox\Core\Page\ShowPageTree;
use Psr\Http\Message\ResponseInterface;
use Psr\Http\Message\ServerRequestInterface;
use Psr\Http\Server\RequestHandlerInterface;

/**
 * A printable checklist of the sitemap: every page the user may open
 * as a line to tick, with its address and what differs from
 * "published", for checks of the whole website. Without the frame,
 * so it fits on paper.
 */
final readonly class PageChecklistHandler implements RequestHandlerInterface
{
    public function __construct(
        private BackendView $view,
        private Runner $runner,
        private Languages $languages,
        private Config $config,
    ) {}

    public function handle(ServerRequestInterface $request): ResponseInterface
    {
        if (null === $this->view->user()) {
            return $this->view->requireUser($request) ?? $this->view->redirect('/');
        }

        $tree = PageTree::of($this->runner->ask(new ShowPageTree()), $this->languages);

        return $this->view->render($request, '@backend/pages/checklist.twig', [
            'tree' => $tree->rows,
            'count' => $tree->size(),
            'site' => $this->config->string('app.name', 'Frootbox'),
            'date' => new DateTimeImmutable(),
        ]);
    }
}
