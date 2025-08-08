<?php

declare(strict_types=1);

namespace App\Enums;

use App\Traits\EnumToArray;

enum ExpectedWinEnum: string
{
    use EnumToArray;

    case LOW_WIN = 'Low Win';
    case HIGH_WIN = 'High Win';

}
