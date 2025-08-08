<?php

declare(strict_types=1);

namespace App\Actions;

use Exception;
use App\Models\Bet;
use App\Models\BetStake;
use App\Http\Requests\BetRequest;
use Illuminate\Support\Facades\DB;
use App\Repositories\BetRepository;
use App\Actions\PaginatorServiceInterface;
use App\Enums\ExpectedWinEnum;
use Illuminate\Pagination\LengthAwarePaginator;


final readonly class BetService
{
    public function __construct(
        private BetRepository $betRepository
    ) {}

    public function index(): LengthAwarePaginator
    {
        $perPage = request()->integer('perPage', PaginatorServiceInterface::PER_PAGE);

        return $this->betRepository->list($perPage);
    }

    /**
     * @throws Exception
    */
    public function store(BetRequest $request): void
    {
        DB::transaction(function () use ($request): void {
            $betData = $request->validated();

            $betStakes = $betData['bet_stakes'] ?? [];
            unset($betData['bet_stakes']);

            $betData['punter_id'] = auth()->id();
            $bet = Bet::query()->create($betData);

            if (! empty($betStakes)) {
                $this->handleBetStakes($bet, $betStakes);
            }
        });
    }

    public function optionsForForm(): array
    {
        return [
            'expected_win' => ExpectedWinEnum::values(),
        ];
    }

    /**
     * @throws Exception
     */
    public function update(BetRequest $request, Bet $bet): void
    {
        DB::transaction(function () use ($request, $bet): void {

            $betData = $request->validated();

            $newBetStakes = $betData['bet_stakes'] ?? [];

            // Update the bets
            $bet->update([
                'home_team' => $betData['home_team'],
                'away_team' => $betData['away_team'],
                'league_title' => $betData['league_title'],
                'date_time' => $betData['date_time'],
            ]);

            // Remove old values
            $bet->betStakes()->delete();

            // Add updated values
            if (! empty($newBetStakes)) {
                $this->handleBetStakes($bet, $newBetStakes);
            }
        });
    }

    public function delete(Bet $bet): void
    {
        DB::transaction(function () use ($bet): void {
            $bet->load('betStakes');
            $this->removeBetStakes($bet);
            $bet->delete();
        });
    }

    private function removeBetStakes(Bet $bet): void
    {
        $bet->load('betStakes')->betStakes->each(function (BetStake $betStake) {
            $betStake->delete();
        });
    }

    private function handleBetStakes(Bet $bet, array $betStakes): void
    {
        foreach ($betStakes as $betStake) {
            BetStake::create([
                'bet_id' => $bet->id,
                'stake' => $betStake['stake'],
                'bet_type' => $betStake['bet_type'],
                'odd' => $betStake['odd'],
                'expected_win' => $betStake['expected_win'],
                'stoploss' => $betStake['stoploss'],
            ]);
        }
    }

}
