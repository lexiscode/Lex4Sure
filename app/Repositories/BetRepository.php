<?php

declare(strict_types=1);

namespace App\Repositories;

use App\Models\Bet;
use App\Repositories\BasePageRepository;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Pagination\LengthAwarePaginator;
use Illuminate\Support\Collection;
use Spatie\QueryBuilder\AllowedFilter;
use Spatie\QueryBuilder\QueryBuilder;

class BetRepository extends BasePageRepository
{
    public function list(int $perPage): LengthAwarePaginator
    {
        return QueryBuilder::for(Bet::class)
            ->allowedSorts(['league_title', 'result', 'created_at'])
            ->allowedFilters([
                'result',
                $this->getAllowedGlobalSearch(),
                $this->getEnablingFilter(),
            ])
            ->with(['betStakes'])
            ->paginate($perPage)
            ->withQueryString();
    }

    private function getAllowedGlobalSearch(): AllowedFilter
    {
        return AllowedFilter::callback('global', static function (Builder $query, $values): void {
            /** @var iterable<(int|string), mixed> $values */
            $query->where(function (Builder $query) use ($values): void {
                Collection::wrap($values)->each(function ($value) use ($query): void {
                    /** @var string $value */
                    $query
                        ->orWhere('home_team', 'LIKE', "%$value%")
                        ->orWhere('away_team', 'LIKE', "%$value%");
                });
            });
        });
    }
}
