<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Stripe\Stripe;
use Stripe\Checkout\Session;
use Illuminate\Support\Facades\Log;
use Stripe\Checkout\Session;
namespace App\Http\Controllers;
use Stripe\Checkout\Session as StripeSession;


use App\Models\User;
use Laravel\Cashier\Exceptions\IncompletePayment;

class PaymentController extends Controller
{
    public function createPaymentIntent(Request $request)
    {
        $user = Auth::user();

        // Ensure user is authenticated
        if (!$user) {
            return response()->json(['message' => 'Unauthorized'], 401);
        }

        // Create a PaymentIntent for $9
        $paymentIntent = $user->createSetupIntent();

        return response()->json([
            'client_secret' => $paymentIntent->client_secret,
        ]);
    }

    public function processPayment(Request $request)
    {
        $request->validate(['payment_method' => 'required|string']);

        $user = Auth::user();

        if (!$user) {
            return response()->json(['message' => 'Unauthorized'], 401);
        }

        try {
            // Charge $9 for the editor role
            $user->charge(900, $request->payment_method);

            // Assign the editor role
            $user->syncRoles(['editor']);

            return response()->json(['message' => 'Payment successful. Role updated to editor.'], 200);
        } catch (\Exception $e) {
            return response()->json(['error' => $e->getMessage()], 500);
        }
    }
}
