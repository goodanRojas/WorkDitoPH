<?php

namespace App\Http\Controllers\Webhooks;

use App\Http\Controllers\Controller;
use App\Models\SubscriptionPayment;
use App\Services\Payments\PayMongoService;
use App\Services\Subscription\EmployerSubscriptionService;
use Illuminate\Http\Request;
use Illuminate\Http\Response;

class PayMongoWebhookController extends Controller
{
    public function __construct(
        protected PayMongoService $payMongoService,
        protected EmployerSubscriptionService $subscriptionService
    ) {
    }

    public function handle(Request $request): Response
    {
        $payload = $request->getContent();
        $signature = $request->header('paymongo-signature') ?? $request->header('x-paymongo-signature');

        abort_unless($this->payMongoService->verifyWebhookSignature($signature, $payload), 403);

        $data = $request->all();
        $eventType = data_get($data, 'data.attributes.type');
        $paymentId = data_get($data, 'data.attributes.data.attributes.metadata.subscription_payment_id')
            ?? data_get($data, 'data.attributes.data.attributes.metadata.payment_id');

        if (! $paymentId) {
            return response()->noContent();
        }

        $payment = SubscriptionPayment::query()->find($paymentId);

        if (! $payment) {
            return response()->noContent();
        }

        $payment->forceFill([
            'provider_checkout_id' => $payment->provider_checkout_id ?? data_get($data, 'data.attributes.data.id'),
            'provider_payment_intent_id' => data_get($data, 'data.attributes.data.attributes.payment_intent_id'),
            'provider_payment_id' => data_get($data, 'data.attributes.data.attributes.payments.0.id') ?? data_get($data, 'data.id'),
            'raw_payload' => $data,
        ])->save();

        if (str_contains((string) $eventType, 'paid') || str_contains((string) $eventType, 'payment.paid')) {
            $this->subscriptionService->markPaymentPaid($payment);
        } elseif (str_contains((string) $eventType, 'failed') || str_contains((string) $eventType, 'expired')) {
            $this->subscriptionService->markPaymentFailed($payment, $data);
        }

        return response()->noContent();
    }
}
