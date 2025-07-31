<?php

declare(strict_types=1);

namespace App\Http\Controllers;

use Exception;
use Throwable;
use App\Models\Bet;
use Inertia\Inertia;
use Inertia\Response;
use App\Actions\BetService;
use App\Http\Requests\BetRequest;
use App\Http\Controllers\Controller;
use Illuminate\Http\RedirectResponse;
use Illuminate\Auth\Access\AuthorizationException;

final class BetController extends Controller
{
    public function __construct(
        private readonly BetService $betService
    ) {}

    /**
     * @throws AuthorizationException|Throwable
     */
    public function index(): Response
    {
        $bets = $this->betService->index();

        return Inertia::render('Punters/Bets/Index', ['bets' => $bets]);
    }

    /**
     * @throws AuthorizationException
     */
    public function create(): Response
    {
        return Inertia::render('Punters/Bets/Create');
    }

    /**
     * @throws AuthorizationException
     */
    public function store(BetRequest $request): RedirectResponse
    {
        try {
            $this->betService->store($request);

            return to_route('bets.index')->with('status', 'Bet created successfully!');
        } catch (Exception $e) {
            return back()->withErrors(['errors' => $e->getMessage()]);
        }
    }

    /**
     * @throws AuthorizationException
     */
    public function edit(Bet $bet): Response
    {
        $bet->load('betStakes');

        return Inertia::render('Punters/Bets/Edit', array_merge(
            ['editBet' => $bet],
        ));
    }

    /**
     * @throws AuthorizationException
     */
    public function update(BetRequest $request, Bet $bet): RedirectResponse
    {
        try {
            $this->betService->update($request, $bet);

            return to_route('bets.index')->with('status', 'Bet updated successfully!');
        } catch (Exception $e) {
            return back()->withErrors(['errors' => $e->getMessage()]);
        }
    }

    /**
     * @throws AuthorizationException|Throwable
     */
    public function destroy(Bet $bet): RedirectResponse
    {
        try {
            $this->betService->delete($bet);

            return to_route('bets.index')->with('status', 'Bet deleted successfully!');
        } catch (Exception $e) {
            return back()->withErrors(['errors' => $e->getMessage()]);
        }
    }
}
