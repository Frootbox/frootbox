<?php

/*
 * SPDX-License-Identifier: MIT
 */

declare(strict_types=1);

namespace Frootbox\PriceLists\Backend;

use Frootbox\Backend\View\BackendView;
use Frootbox\Core\Action\Runner;
use Frootbox\Core\Language\Languages;
use Frootbox\PriceLists\List\Item;
use Frootbox\PriceLists\List\PriceListEditor;
use Frootbox\PriceLists\List\Section;
use Frootbox\PriceLists\List\ShowList;
use Frootbox\PriceLists\Website\Amounts;
use Psr\Http\Message\ResponseInterface;
use Psr\Http\Message\ServerRequestInterface;
use Psr\Http\Server\RequestHandlerInterface;

/**
 * A new price list or one to edit (decision 0368): texts by language and
 * the currency in the draft, sections and items each through their own
 * action, publishing and deleting.
 */
final readonly class ListHandler implements RequestHandlerInterface
{
    public function __construct(
        private BackendView $view,
        private Runner $runner,
        private Languages $languages,
    ) {}

    public function handle(ServerRequestInterface $request): ResponseInterface
    {
        if (null === $this->view->user()) {
            return $this->view->requireUser($request) ?? $this->view->redirect('/');
        }

        $id = $request->getAttribute('id');

        if (!\is_string($id)) {
            return $this->view->render($request, '@frootbox/price-lists/backend/list-new.twig', [
                'language' => $this->languages->default(),
            ]);
        }

        $details = $this->runner->ask(new ShowList($id));
        $chosen = $request->getQueryParams()['language'] ?? null;
        $language = \is_string($chosen) && $this->languages->has($chosen) ? $this->languages->get($chosen) : $this->languages->default();
        $data = $details->current();
        $code = $language->code;
        $first = $this->languages->default()->code;

        return $this->view->render($request, '@frootbox/price-lists/backend/list.twig', [
            'list' => $details,
            'data' => $data,
            'title' => '' !== ($data->translations[$code]['title'] ?? '') ? $data->translations[$code]['title'] : $data->title($first),
            'language' => $language,
            'languages' => $this->languages->all(),
            'translation' => $data->translations[$code] ?? null,
            'source' => ['title' => $data->title($first)],
            'slots' => range(0, PriceListEditor::MAX_PRICES - 1),
            'choices' => array_map(static fn(Section $section): array => ['value' => $section->key, 'label' => '' !== $section->title($code) ? $section->title($code) : $section->key], $data->sections),
            'sections' => array_map(static fn(Section $section): array => [
                'key' => $section->key,
                'title' => $section->translations[$code]['title'] ?? '',
                'fill' => [
                    'section' => $section->key,
                    'translations.' . $code . '.title' => $section->translations[$code]['title'] ?? '',
                    'translations.' . $code . '.text' => $section->translations[$code]['text'] ?? '',
                ],
                'items' => array_map(static function (Item $item) use ($code, $data, $section): array {
                    $fill = [
                        'item' => $item->key,
                        'section' => $section->key,
                        'number' => $item->number,
                        'translations.' . $code . '.name' => $item->translations[$code]['name'] ?? '',
                        'translations.' . $code . '.text' => $item->translations[$code]['text'] ?? '',
                    ];

                    foreach (range(0, PriceListEditor::MAX_PRICES - 1) as $slot) {
                        $price = $item->prices[$slot] ?? null;
                        $fill['prices.' . $slot . '.amount'] = null === $price ? '' : $price->amount;
                        $fill['prices.' . $slot . '.labels.' . $code] = $price?->labels[$code] ?? '';
                    }

                    return [
                        'key' => $item->key,
                        'number' => $item->number,
                        'name' => $item->translations[$code]['name'] ?? '',
                        'prices' => implode(' · ', array_map(static fn($price): string => trim($price->label($code) . ' ' . Amounts::format($price->amount, $data->currency, $code)), $item->prices)),
                        'fill' => $fill,
                    ];
                }, $section->items),
            ], $data->sections),
        ]);
    }
}
