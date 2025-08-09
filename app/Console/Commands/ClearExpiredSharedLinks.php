<?php

namespace App\Console\Commands;

use Illuminate\Console\Command;
use App\Models\SharedBet;
use Carbon\Carbon;

class ClearExpiredSharedLinks extends Command
{
    /**
     * The name and signature of the console command.
     *
     * @var string
     */
    protected $signature = 'shared-bets:clear-expired';

    /**
     * The console command description.
     *
     * @var string
     */
    protected $description = 'Clear all expired shared bet links from the last month';

    /**
     * Execute the console command.
     */
    public function handle()
    {
        $oneMonthAgo = Carbon::now()->subMonth();

        $deleted = SharedBet::where('expires_at', '<', $oneMonthAgo)->delete();

        $this->info("Deleted {$deleted} expired shared bet(s) older than one month.");
    }
}
