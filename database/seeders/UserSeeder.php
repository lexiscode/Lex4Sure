<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Seeder;

use Illuminate\Support\Facades\Hash;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;

class UserSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $user = new User();

        $user->username = 'lexiscode';
        $user->first_name = 'Alexander';
        $user->last_name = 'Nwokorie';
        $user->email = 'lex4sure@gmail.com';
        $user->password = Hash::make('Unlockme123');

        $user->save();
    }
}
