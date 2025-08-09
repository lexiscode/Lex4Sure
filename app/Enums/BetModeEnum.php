<?php

declare(strict_types=1);

namespace App\Enums;

use App\Traits\EnumToArray;

enum BetModeEnum: string
{
    use EnumToArray;

    case DUAL_PROFIT_MODE = 'dual_profit_mode';
    case SAFE_MODE = 'safe_mode';
    case STRICT_DUTCH_MODE = 'strict_dutch_mode';
    case FLEXIBLE_DUTCH_MODE = 'flexible_dutch_mode';
    case STOPLOSS_MODE = 'stoploss_mode';

}
