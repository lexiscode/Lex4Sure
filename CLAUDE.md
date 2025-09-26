# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Development Commands

### Initial Setup
- Copy `.env.example` to `.env`
- Create database `lex4ure` in PhpMyAdmin and import `lex4sure.sql`
- Run `composer install` to install PHP dependencies
- Run `npm install` to install JavaScript dependencies

### Development Servers
- Frontend: `npm run dev` (Vite development server)
- Backend: `php -S localhost:8000 -t public` (PHP built-in server)
- Visit: `http://localhost:8000`

### Build & Test Commands
- Build frontend: `npm run build`
- Run tests: `./vendor/bin/phpunit` or `php artisan test`
- Laravel Pint (code formatting): `./vendor/bin/pint`

## Architecture Overview

This is a Laravel 10 application with React + TypeScript frontend using Inertia.js for seamless SPA experience. The application appears to be a betting/gambling calculator system with subscription-based access.

### Core Framework Stack
- **Backend**: Laravel 10 (PHP 8.1+)
- **Frontend**: React 18 + TypeScript + Vite
- **Bridge**: Inertia.js for SPA without API
- **Styling**: Bootstrap 5 + React Bootstrap
- **Payment**: Paystack integration
- **Authentication**: Laravel Sanctum

### Key Application Domains

**Betting Modes & Calculators:**
- Safe Mode (`SafeModeController`, `SafeModeService`)
- Dutch Mode (`DutchModeController`) - includes flexible variant
- Stop Loss Mode (`StopLossModeController`)
- Dual Profit Mode (`DualProfitModeService`)
- Both Odds Profit (`BothOddsProfitController`)
- Risk Reward Simulator (`RiskRewardSimulatorController`)

**User Management:**
- Two user types: Users (subscribers) and Punters (bet providers)
- Role-based access control via `RoleEnum` and `RoleMiddleware`
- Subscription system with expiry handling via scheduled commands

**Subscription System:**
- User-to-app subscriptions (`Subscription` model)
- User-to-punter subscriptions (`UserToPunterSubscription` model)
- Middleware enforces active subscriptions: `EnsureUserHasActiveSubscription`, `EnsureUserToPunterHasActiveSubscription`

### Directory Structure
- `app/Actions/` - Business logic services for betting calculations
- `app/Enums/` - Application enums (BetMode, BetResult, Roles, etc.)
- `app/Http/Controllers/` - Laravel controllers, organized by feature
- `app/Models/` - Eloquent models (User, Bet, Payment, Subscription, etc.)
- `resources/js/Pages/` - React page components organized by feature
- `resources/js/Components/` - Reusable React components
- `resources/js/Helpers/` - TypeScript utility functions

### Database Models
- `User` - Main user accounts
- `PunterProfile` - Extended profile for punters
- `Bet` - Betting records with stakes
- `Subscription` - User subscription plans
- `Payment` - Payment records via Paystack
- `SharedBet` - Shareable bet calculations

### Key Features
- Bet sharing system with expirable links (`SharedBetController`)
- Referral system (`StoreReferralCode` middleware)
- Online user tracking (`TrackOnlineUsers` middleware)
- Scheduled tasks for cleanup and subscription management

## Testing Notes
- Default punter password: `Unlockme123`
- Uses PHPUnit for backend testing
- Test environment configured in `phpunit.xml`