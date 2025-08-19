<?php

namespace App\Http\Controllers\PaymentApi;

use App\Models\Payment;
use Illuminate\Http\Request;
use App\Http\Controllers\Controller;
use Illuminate\Support\Facades\Auth;

class UserPaystackController extends Controller
{
    public function callback(Request $request)
    {
        // Validate webhook signature for security
        $signature = $request->header('x-paystack-signature');
        $secret_key = env('PAYSTACK_SECRET_KEY');
        
        if (!$signature || !$this->verifyPaystackSignature($request->getContent(), $signature, $secret_key)) {
            return response()->json(['error' => 'Invalid signature'], 400);
        }

        $reference = $request->reference;

        if (!$reference) {
            return redirect()->route('user-cancel')->withErrors(['error' => 'Invalid payment reference']);
        }

        $curl = curl_init();
        curl_setopt_array($curl, array(
            CURLOPT_URL => "https://api.paystack.co/transaction/verify/{$reference}",
            CURLOPT_RETURNTRANSFER => true,
            CURLOPT_ENCODING => "",
            CURLOPT_MAXREDIRS => 10,
            CURLOPT_TIMEOUT => 30,
            CURLOPT_HTTP_VERSION => CURL_HTTP_VERSION_1_1,
            CURLOPT_CUSTOMREQUEST => "GET",
            CURLOPT_HTTPHEADER => array(
                "Authorization: Bearer $secret_key",
                "Cache-Control: no-cache",
            ),
        ));

        $response = curl_exec($curl);
        $curl_error = curl_error($curl);
        curl_close($curl);

        if ($curl_error) {
            return redirect()->route('user-cancel')->withErrors(['error' => 'Payment verification failed']);
        }

        $response = json_decode($response);

        if (!$response || !isset($response->data) || $response->data->status !== 'success') {
            return redirect()->route('user-cancel')->withErrors(['error' => 'Payment verification failed']);
        }

        // Check if payment already exists to prevent duplicate processing
        $existingPayment = Payment::where('payment_id', $reference)->first();
        if ($existingPayment) {
            return redirect()->route('user-success');
        }

        $obj = new Payment;
        $obj->payment_id = $reference;
        $obj->amount = $response->data->amount / 100;
        $obj->payment_method = $response->data->channel;
        $obj->payment_status = 'success';
        $obj->user_id = Auth::id();
        $obj->save();

        return redirect()->route('user-success');
    }

    private function verifyPaystackSignature($payload, $signature, $secret): bool
    {
        return hash_equals($signature, hash_hmac('sha512', $payload, $secret));
    }

    public function success()
    {
        return redirect('/user-dashboard')->with('status', 'Wallet credited!');
    }

    public function cancel()
    {
        return redirect('/user-dashboard')->withErrors('error', 'Payment cancelled! Try again.');
    }
}
