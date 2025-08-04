<?php

namespace Database\Seeders;

use App\Models\Faq;
use Illuminate\Database\Seeder;

class FaqSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        Faq::create([
            'question' => 'What is Lex4Sure?',
            'answer' => 'Lex4Sure is a social prediction and betting strategy marketplace where expert punters showcase winning strategies and users subscribe to follow them.',
        ]);

        Faq::create([
            'question' => 'How do I subscribe to a punter?',
            'answer' => 'Simply click "Subscribe" on the punter’s profile or betting tool page, choose your plan, and make payment to get full access to their bet tips and analytics.',
        ]);

        Faq::create([
            'question' => 'Can I trust the win rate shown?',
            'answer' => 'Yes. All stats and win rates are auto-calculated based on actual betting history and are verified in real-time using our analytics engine.',
        ]);

        Faq::create([
            'question' => 'What payment methods are supported?',
            'answer' => 'We support bank transfers, credit/debit cards, and local payment gateways for secure transactions.',
        ]);

    }
}
