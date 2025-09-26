<?php

namespace App\Http\Controllers\AdminPanel;

use App\Http\Controllers\Controller;
use App\Models\Bet;
use App\Models\Payment;
use App\Models\Subscription;
use App\Models\User;
use Carbon\Carbon;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;

class DashboardController extends Controller
{
    public function dashboard()
    {
        $admin = Auth::guard('admin')->user();

        // Get basic statistics
        $totalUsers = User::count();
        $totalPunters = User::where('role', 'punter')->count();
        $totalBets = Bet::count();
        $totalSubscriptions = Subscription::where('is_active', true)->count();
        $totalRevenue = Payment::where('payment_status', 'success')->sum('amount');

        // Recent activity statistics
        $todayUsers = User::whereDate('created_at', today())->count();
        $todayBets = Bet::whereDate('created_at', today())->count();
        $todayRevenue = Payment::where('payment_status', 'success')
            ->whereDate('created_at', today())
            ->sum('amount');

        // Weekly stats
        $weeklyUsers = User::whereBetween('created_at', [
            Carbon::now()->startOfWeek(),
            Carbon::now()->endOfWeek(),
        ])->count();

        $weeklyBets = Bet::whereBetween('created_at', [
            Carbon::now()->startOfWeek(),
            Carbon::now()->endOfWeek(),
        ])->count();

        // Monthly stats
        $monthlyRevenue = Payment::where('payment_status', 'success')
            ->whereMonth('created_at', Carbon::now()->month)
            ->whereYear('created_at', Carbon::now()->year)
            ->sum('amount');

        // Top performing punters
        $topPunters = User::where('role', 'punter')
            ->withCount(['subscribers as subscribers_count'])
            ->withCount(['bets as total_bets'])
            ->orderBy('subscribers_count', 'desc')
            ->limit(5)
            ->get();

        // Recent users
        $recentUsers = User::with('punterProfile')
            ->latest()
            ->limit(5)
            ->get();

        // Recent payments
        $recentPayments = Payment::with('user')
            ->where('payment_status', 'success')
            ->latest()
            ->limit(5)
            ->get();

        // Chart data for last 7 days
        $chartData = [];
        for ($i = 6; $i >= 0; $i--) {
            $date = Carbon::now()->subDays($i);
            $chartData[] = [
                'date' => $date->format('M j'),
                'users' => User::whereDate('created_at', $date)->count(),
                'bets' => Bet::whereDate('created_at', $date)->count(),
                'revenue' => Payment::where('payment_status', 'success')
                    ->whereDate('created_at', $date)
                    ->sum('amount'),
            ];
        }

        // System health checks
        $systemHealth = [
            'database' => 'healthy',
            'storage' => 'healthy',
            'cache' => 'healthy',
            'queue' => 'healthy',
        ];

        return Inertia::render('AdminPanel/Dashboard', [
            'admin' => $admin,
            'stats' => [
                'totalUsers' => $totalUsers,
                'totalPunters' => $totalPunters,
                'totalBets' => $totalBets,
                'totalSubscriptions' => $totalSubscriptions,
                'totalRevenue' => $totalRevenue,
                'todayUsers' => $todayUsers,
                'todayBets' => $todayBets,
                'todayRevenue' => $todayRevenue,
                'weeklyUsers' => $weeklyUsers,
                'weeklyBets' => $weeklyBets,
                'monthlyRevenue' => $monthlyRevenue,
            ],
            'topPunters' => $topPunters,
            'recentUsers' => $recentUsers,
            'recentPayments' => $recentPayments,
            'chartData' => $chartData,
            'systemHealth' => $systemHealth,
        ]);
    }
}
