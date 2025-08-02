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
        // Default User
        User::create([
            'username' => 'user',
            'first_name' => 'User',
            'last_name' => 'Test',
            'role' => 'user',
            'email' => 'user@gmail.com',
            'password' => Hash::make('Unlockme123'),
        ]);

        // Admin
        User::create([
            'username' => 'admin',
            'first_name' => 'Admin',
            'last_name' => 'Test',
            'role' => 'admin',
            'email' => 'lex4ure@gmail.com',
            'password' => Hash::make('Unlockme123'),
        ]);

        // Punter
        $punter = User::create([
            'username' => 'punter',
            'first_name' => 'Punter',
            'last_name' => 'Test',
            'role' => 'punter',
            'email' => 'punter@gmail.com',
            'password' => Hash::make('Unlockme123'),
        ]);

        // Create Punter Profile with default avatar
        $punter->punterProfile()->create([
            'avatar_url' => 'avatars/default.png',
            'bio' => 'Professional football analyst!'
        ]);

        // Seed 39 more punters to make a total of 40
        for ($i = 2; $i <= 40; $i++) {
            $punter = User::create([
                'username' => 'punter' . $i,
                'first_name' => 'Punter' . $i,
                'last_name' => 'Test',
                'role' => 'punter',
                'email' => 'punter' . $i . '@gmail.com',
                'password' => Hash::make('Unlockme123'),
            ]);
            $punter->punterProfile()->create([
                'avatar_url' => 'avatars/default.png',
                'bio' => 'Professional football analyst!'
            ]);
        }

    }
}
