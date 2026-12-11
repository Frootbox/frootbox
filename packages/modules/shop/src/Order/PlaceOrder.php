<?php

/*
 * SPDX-License-Identifier: MIT
 */

declare(strict_types=1);

namespace Frootbox\Shop\Order;

use Frootbox\Core\Action\Action;
use Frootbox\Core\Action\AsAction;
use Frootbox\Core\Action\ConflictException;
use Frootbox\Core\Action\InvalidInputException;
use Frootbox\Core\Action\Schema\Description;
use Frootbox\Core\Action\Schema\Length;
use Frootbox\Core\Action\Schema\ListOf;
use Frootbox\Core\Language\Languages;
use Frootbox\Core\Support\Message;
use Frootbox\Shop\Cart\Carts;
use Frootbox\Shop\Provider\Guest;
use Frootbox\Shop\Provider\Lines;
use Frootbox\Shop\Provider\OrderRequest;
use Frootbox\Shop\Provider\OrderSummary;
use Frootbox\Shop\Provider\PaymentStatus;
use Frootbox\Shop\Provider\ShopProvider;
use Frootbox\Shop\Provider\TotalChanged;
use Frootbox\Shop\Shop;
use Frootbox\Shop\ShopSession;

/**
 * @implements Action<OrderSummary>
 */
#[AsAction('frootbox/shop/order.place', 'Orders the cart at the shop, for the signed-in customer or, where the shop allows it, for a guest with name, email and billing address; the same key again gives the same order', public: true, undoable: false)]
final readonly class PlaceOrder implements Action
{
    public const string NAME = 'frootbox/shop/order.place';

    /** The fields of a guest with their longest value; required ones first. */
    private const array GUEST = ['lastName' => 100, 'email' => 200, 'street' => 200, 'postalCode' => 20, 'city' => 100, 'firstName' => 100, 'salutation' => 10, 'company' => 200, 'addition' => 200, 'country' => 2, 'phone' => 50];

    private const array REQUIRED = ['lastName', 'email', 'street', 'postalCode', 'city'];

    /**
     * @param list<string>              $consents
     * @param array<string, mixed>|null $customer
     */
    public function __construct(
        #[Length(min: 1, max: 100)]
        public string $shippingMethod,
        #[Length(min: 1, max: 100)]
        public string $paymentMethod,
        #[Description('The total gross in cents the customer saw; if it changed meanwhile, nothing is ordered')]
        public int $expectedGross,
        #[Description('A key of the checkout, so sending twice orders once')]
        #[Length(min: 8, max: 100)]
        public string $key,
        #[Length(max: 100)]
        public ?string $deliveryAddressId = null,
        #[Length(max: 100)]
        public ?string $reference = null,
        #[Length(max: 2000)]
        public ?string $comment = null,
        #[Description('Keys of the legal texts the customer agreed to')]
        #[ListOf('string')]
        public array $consents = [],
        #[Description('The guest who orders without an account: lastName, email, street, postalCode, city, and optionally salutation (mr, ms, diverse), firstName, company, addition, country (ISO 3166-1 alpha-2, default DE), phone; ignored for a signed-in customer')]
        public ?array $customer = null,
        #[Description('Where the provider of an online payment sends the customer afterwards; the website sets it')]
        #[Length(max: 2000)]
        public ?string $returnUrl = null,
        #[Description('Where the customer goes when giving up an online payment')]
        #[Length(max: 2000)]
        public ?string $cancelUrl = null,
        #[Description('The language of the customer, for the messages after the payment')]
        #[Length(max: 10)]
        public ?string $language = null,
    ) {}

    public function handle(Shop $shop, Carts $carts, ShopSession $session, Languages $languages): OrderSummary
    {
        $session->require();
        $lines = $session->cart();

        if ([] === $lines) {
            throw new ConflictException('The cart is empty.');
        }

        $channel = $shop->call(self::NAME, static fn(ShopProvider $provider) => $provider->channel());
        $guest = null;

        if (null === $session->customer()) {
            if (!$channel->guestOrders) {
                throw Shop::signIn();
            }

            $guest = $this->guest();
        }

        $consents = [];

        foreach ($channel->legal as $text) {
            // Only required texts are agreed to, the others are a notice.
            if (!$text->required) {
                continue;
            }

            if (\in_array($text->key, $this->consents, true)) {
                $consents[] = ['key' => $text->key, 'version' => $text->version];
            } else {
                throw new InvalidInputException(self::NAME, ['/consents' => new Message('Please agree to “{title}”.', ['title' => $text->title])]);
            }
        }

        $request = new OrderRequest(
            new Lines($lines),
            $this->shippingMethod,
            $this->paymentMethod,
            $this->expectedGross,
            self::text($this->deliveryAddressId),
            self::text($this->reference),
            self::text($this->comment),
            $consents,
            $guest,
            self::text($this->returnUrl),
            self::text($this->cancelUrl),
        );

        try {
            $order = $shop->forVisitor(self::NAME, fn(ShopProvider $provider, ?string $token): OrderSummary => $provider->placeOrder($token, $request, $this->key));
        } catch (TotalChanged) {
            throw new ConflictException('The total has changed meanwhile. Please check the order and send it again.');
        }

        $carts->clear();
        $payment = $order->payment;
        // The customer pays at the provider now and comes back to complete it (decision 0406).
        $session->setPendingPayment(null === $payment || PaymentStatus::Pending !== $payment->status || null === $payment->redirectUrl ? null : [
            'order' => $order->id,
            'number' => $order->number,
            'method' => $payment->method,
            'language' => null !== $this->language && $languages->has($this->language) ? $this->language : $languages->default()->code,
        ]);

        return $order;
    }

    /**
     * The guest from the input, checked.
     */
    private function guest(): Guest
    {
        $errors = [];
        $values = [];

        foreach (self::GUEST as $field => $length) {
            $value = $this->customer[$field] ?? null;
            $value = \is_string($value) ? trim(preg_replace('/\s+/u', ' ', $value) ?? '') : '';
            $values[$field] = $value;

            if ('' === $value) {
                if (\in_array($field, self::REQUIRED, true)) {
                    $errors['/customer/' . $field] = new Message('Please fill in this field.');
                }
            } elseif (mb_strlen($value) > $length) {
                $errors['/customer/' . $field] = new Message('Please use at most {max} characters.', ['max' => $length]);
            }
        }

        if ('' !== $values['email'] && false === filter_var($values['email'], \FILTER_VALIDATE_EMAIL)) {
            $errors['/customer/email'] = new Message('Please enter a valid email address.');
        }

        if ('' !== $values['salutation'] && !\in_array($values['salutation'], ['mr', 'ms', 'diverse'], true)) {
            $errors['/customer/salutation'] = new Message('Please choose a salutation.');
        }

        if ('' !== $values['country'] && 1 !== preg_match('/^[A-Za-z]{2}$/', $values['country'])) {
            $errors['/customer/country'] = new Message('Please use the two-letter code of the country.');
        }

        if ([] !== $errors) {
            throw new InvalidInputException(self::NAME, $errors);
        }

        $optional = static fn(string $field): ?string => '' === $values[$field] ? null : $values[$field];

        return new Guest(
            $values['lastName'],
            $values['email'],
            $values['street'],
            $values['postalCode'],
            $values['city'],
            $optional('firstName'),
            $optional('salutation'),
            $optional('company'),
            $optional('addition'),
            strtoupper($optional('country') ?? 'DE'),
            $optional('phone'),
        );
    }

    private static function text(?string $value): ?string
    {
        return null === $value || '' === trim($value) ? null : trim($value);
    }
}
