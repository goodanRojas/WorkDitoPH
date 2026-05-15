<?php

namespace App\Services\Payments;

use App\Models\SubscriptionPayment;
use Illuminate\Http\Client\Factory as HttpFactory;
use Illuminate\Http\Client\Response;
use Illuminate\Support\Arr;
use RuntimeException;
use Inertia\Inertia;

class PayMongoService
{
    public function __construct(
        protected HttpFactory $http
    ) {
    }

    public function isConfigured(): bool
    {
        return filled(config('services.paymongo.secret_key'))
            && filled(config('services.paymongo.base_url'));
    }

    /**
     * @return array<string, mixed>
     */
    public function createCheckout(
        SubscriptionPayment $payment,
        string $successUrl,
        string $failedUrl
    ): array {
        if (!$this->isConfigured()) {
            return [
                'provider_checkout_id' => null,
                'checkout_url' => null,
                'raw' => [
                    'status' => 'provider_not_configured',
                    'message' => 'PayMongo sandbox keys are not configured yet.',
                ],
            ];
        }
        $payload = [
            'data' => [
                'attributes' => [
                    'billing' => [
                        'name' => $payment->employer->company_name,
                        'email' => $payment->employer->company_email,
                    ],
                    'line_items' => [
                        [
                            'currency' => "PHP",
                            'amount' => (int) round(((float) $payment->amount) * 100),
                            'name' => $payment->subscriptionPlan->name,
                            'quantity' => 1,
                            'description' => $payment->subscriptionPlan->description
                                ?? 'WorkDitoPH employer subscription',
                            'images' => [],
                        ],
                    ],
                    'payment_method_types' => ['card'],
                    'description' => 'WorkDitoPH employer subscription payment',
                    'success_url' => $successUrl,
                    'cancel_url' => $failedUrl,
                    'metadata' => [
                        'subscription_payment_id' => (string) $payment->id,
                        'employer_subscription_id' => (string) $payment->employer_subscription_id,
                    ],
                ],
            ],
        ];
        $response = $this->request()->post('/checkout_sessions', $payload);
        $this->throwIfInvalid($response);

        return [
            'provider_checkout_id' => Arr::get($response->json(), 'data.id'),
            'checkout_url' => Arr::get($response->json(), 'data.attributes.checkout_url'),
            'raw' => $response->json(),
        ];
    }

    public function verifyWebhookSignature(?string $signature, string $payload): bool
    {
        $secret = config('services.paymongo.webhook_secret');

        if (!filled($secret)) {
            return true;
        }

        return hash_equals(hash_hmac('sha256', $payload, $secret), (string) $signature);
    }

    protected function request()
    {
        return $this->http
            ->baseUrl((string) config('services.paymongo.base_url'))
            ->withBasicAuth((string) config('services.paymongo.secret_key'), '')
            ->acceptJson()
            ->asJson();
    }

    protected function throwIfInvalid(Response $response): void
    {
        if ($response->failed()) {
            logger()->error('PayMongo checkout error', [
                'status' => $response->status(),
                'body' => $response->json(),
                'raw' => $response->body(),
            ]);

            throw new RuntimeException(
                'Unable to create PayMongo checkout session. Status: '
                . $response->status()
                . ' Body: '
                . $response->body()
            );
        }
    }
}
