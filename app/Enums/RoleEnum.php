<?php

declare(strict_types=1);

namespace App\Enums;

use App\Traits\EnumToArray;

enum RoleEnum: string
{
    use EnumToArray;

    case USER = 'user';
    case PUNTER = 'punter';
    case ADMIN = 'admin';
}
