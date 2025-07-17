<?php

declare(strict_types=1);

namespace App\Enums;

use App\Traits\EnumToArray;

enum SubscriptionPlanEnum: string
{
    use EnumToArray;
    
    case DAILY = 'daily';
    case WEEKLY = 'weekly';
    case MONTHLY = 'monthly';

}
