<?php

/*
 * SPDX-License-Identifier: MIT
 */

declare(strict_types=1);

namespace Frootbox\Shop\Website;

use Frootbox\Core\Action\ActionException;
use Frootbox\Core\Action\Runner;
use Frootbox\Core\Http\Exception\HttpException;
use Frootbox\Core\I18n\Translator;
use Frootbox\Core\I18n\VisitorFormality;
use Frootbox\Core\Support\Message;
use Frootbox\Database\EntityNotFoundException;
use Frootbox\Shop\Order\CompletePayment;
use Frootbox\Shop\Order\ShowPayment;
use Frootbox\Shop\Provider\Payment;
use Frootbox\Shop\ShopSession;
use Psr\Http\Message\ResponseFactoryInterface;
use Psr\Http\Message\ResponseInterface;
use Psr\Http\Message\ServerRequestInterface;
use Psr\Http\Server\RequestHandlerInterface;

/**
 * The way back from the provider of an online payment (decision 0406),
 * at /_shop/payment/<method>. The customer's browser comes back with
 * GET, `?result=return` after paying, `?result=cancel` after giving up;
 * the order is the one the session is paying for, never one from the
 * query. The website sends the customer there again with POST, e.g.
 * after a cancelled payment. Each leads to the page of the checkout
 * with a message.
 */
final readonly class PaymentHandler implements RequestHandlerInterface
{
    public const string ROUTE = '/_shop/payment/{method:[A-Za-z0-9_-]{1,50}}';

    public const string RETURN = 'return';

    public const string CANCEL = 'cancel';

    public function __construct(
        private Runner $runner,
        private ShopSession $session,
        private ShopPages $pages,
        private Translator $translator,
        private VisitorFormality $formality,
        private ResponseFactoryInterface $responses,
    ) {}

    /**
     * The addresses the provider of the payment sends the customer to.
     *
     * @return array{string, string} return and cancel
     */
    public static function urls(ServerRequestInterface $request, string $method): array
    {
        $uri = $request->getUri();
        $base = $uri->getScheme() . '://' . $uri->getAuthority() . '/_shop/payment/' . rawurlencode($method) . '?result=';

        return [$base . self::RETURN, $base . self::CANCEL];
    }

    public function handle(ServerRequestInterface $request): ResponseInterface
    {
        $method = $request->getAttribute('method');

        if (!\is_string($method)) {
            throw HttpException::notFound($request->getUri()->getPath());
        }

        $pending = $this->session->pendingPayment();
        $language = $pending['language'] ?? null;
        $back = $this->pages->href(ShopPages::CHECKOUT, $language) ?? '/';

        if (null === $pending) {
            return $this->redirect($back);
        }

        $language = $pending['language'];
        $result = $request->getQueryParams()['result'] ?? null;

        if ('POST' === $request->getMethod()) {
            return $this->restart($pending, $language, $back);
        }

        if (self::CANCEL === $result) {
            $this->session->flash('order', $this->translate($language, new Message('You gave up the payment. Your order {number} waits for it.', ['number' => $pending['number']])), [], ['retry' => $pending['method'], 'number' => $pending['number']]);

            return $this->redirect($back);
        }

        try {
            $payment = $this->runner->call(CompletePayment::NAME, ['order' => $pending['order']]);
        } catch (ActionException|EntityNotFoundException $error) {
            $this->session->flash('order', $this->translate($language, $error instanceof ActionException ? $error->template : new Message('This is no longer there.')), [], ['retry' => $pending['method'], 'number' => $pending['number']]);

            return $this->redirect($back);
        }

        $paid = $payment instanceof Payment && $payment->paid();
        $this->session->flash(
            'order',
            $this->translate($language, $paid ? new Message('Thank you for your order {number}. Your payment has arrived.', ['number' => $pending['number']]) : new Message('Thank you for your order {number}. Your payment is being processed.', ['number' => $pending['number']])),
            [],
            ['number' => $pending['number']],
            true,
        );

        return $this->redirect($back);
    }

    /**
     * Sends the customer to the provider of the payment again.
     *
     * @param array{order: string, number: string, method: string, language: string} $pending
     */
    private function restart(array $pending, string $language, string $back): ResponseInterface
    {
        try {
            $payment = $this->runner->call(ShowPayment::NAME, ['order' => $pending['order']]);
        } catch (ActionException|EntityNotFoundException $error) {
            $this->session->flash('order', $this->translate($language, $error instanceof ActionException ? $error->template : new Message('This is no longer there.')));

            return $this->redirect($back);
        }

        if ($payment instanceof Payment && null !== $payment->redirectUrl && !$payment->paid()) {
            return $this->redirect($payment->redirectUrl);
        }

        $this->session->flash('order', $this->translate($language, new Message('The payment cannot be started again. Please contact us.')), [], ['number' => $pending['number']]);

        return $this->redirect($back);
    }

    private function translate(string $language, Message $message): string
    {
        return $this->translator->in($language, $message->text, ['frootbox/shop'], $message->parameters, $this->formality->current());
    }

    private function redirect(string $location): ResponseInterface
    {
        return $this->responses->createResponse(303)->withHeader('Location', $location)->withHeader('Cache-Control', 'no-store');
    }
}
