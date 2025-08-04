<?php

declare(strict_types=1);

namespace App\Enums;

enum AppPrefixEnum: string
{

    case USER_MODULE = 'users';
    case PUNTER_MODULE = 'punters';
    case GUEST_MODULE = 'guests';
}
