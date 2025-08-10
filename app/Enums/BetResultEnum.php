<?php

declare(strict_types=1);

namespace App\Enums;

use App\Traits\EnumToArray;

enum BetResultEnum: string
{
    use EnumToArray;

    case WIN = 'win';
    case LOSE = 'lose';
    case RECOVERY = 'recovery';
    case PENDING = 'pending';
}
