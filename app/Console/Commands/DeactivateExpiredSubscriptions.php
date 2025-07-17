<?php

namespace App\Console\Commands;

use App\Models\Subscription;
use Illuminate\Console\Command;

class DeactivateExpiredSubscriptions extends Command
{
    /**
     * The name and signature of the console command.
     *
     * @var string
     */
    protected $signature = 'subscriptions:deactivate-expired';

    /**
     * The console command description.
     *
     * @var string
     */
    protected $description = 'Deactivate expired user subscriptions';

    /**
     * Execute the console command.
     */
    public function handle()
    {
        $activeSubscriptions = Subscription::where('is_active', 1)->where('created_at', '>=', now()->subMonth())->get();

        $expiredCount = 0;

        foreach ($activeSubscriptions as $subscription) {
            $expiryDate = match ($subscription->plan) {
                'daily' => $subscription->created_at->copy()->addDay(),
                'weekly' => $subscription->created_at->copy()->addDays(7),
                'monthly' => $subscription->created_at->copy()->addMonth(),
                default => null,
            };

            if ($expiryDate && now()->greaterThan($expiryDate)) {
                $subscription->update(['is_active' => 0]);
                $expiredCount++;
            }
        }

        $this->info("Expired subscriptions deactivated: $expiredCount");
    }
}
