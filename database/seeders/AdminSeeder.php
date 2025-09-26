<?php

namespace Database\Seeders;

use App\Models\Admin;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class AdminSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $admins = [
            [
                'name' => 'Super Administrator',
                'email' => 'admin@lex4sure.com',
                'password' => Hash::make('password123'),
                'email_verified_at' => now(),
            ],
            [
                'name' => 'System Manager',
                'email' => 'manager@lex4sure.com',
                'password' => Hash::make('manager123'),
                'email_verified_at' => now(),
            ],
            [
                'name' => 'Content Moderator',
                'email' => 'moderator@lex4sure.com',
                'password' => Hash::make('moderator123'),
                'email_verified_at' => now(),
            ],
            [
                'name' => 'Support Administrator',
                'email' => 'support@lex4sure.com',
                'password' => Hash::make('support123'),
                'email_verified_at' => now(),
            ],
            [
                'name' => 'Analytics Admin',
                'email' => 'analytics@lex4sure.com',
                'password' => Hash::make('analytics123'),
                'email_verified_at' => now(),
            ],
        ];

        foreach ($admins as $admin) {
            Admin::create($admin);
        }
    }
}
