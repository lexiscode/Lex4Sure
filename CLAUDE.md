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

### Docker Compose Commands

**Start Services:**
- `docker-compose up -d` - Start all services in detached mode
- `docker-compose up` - Start with logs visible

**Stop Services:**
- `docker-compose down` - Stop and remove containers
- `docker-compose stop` - Stop containers without removing

**Access Container Shell:**
- `docker-compose exec laravel.test bash` - Enter app container
- `docker-compose exec mysql bash` - Enter MySQL container
- Type `exit` to leave the container

**Execute Commands in Container:**
- `docker-compose exec laravel.test php artisan [command]` - Run artisan commands
- `docker-compose exec laravel.test composer [command]` - Run composer commands
- `docker-compose exec laravel.test npm [command]` - Run npm commands
- `docker-compose exec laravel.test php [command]` - Run PHP commands

**View Logs:**
- `docker-compose logs -f` - Follow all service logs
- `docker-compose logs -f laravel.test` - Follow app logs only
- `docker-compose logs -f mysql` - Follow MySQL logs

**Database Management:**
- Access PhpMyAdmin: `http://localhost:8080`
- MySQL CLI: `docker-compose exec mysql mysql -u${DB_USERNAME} -p${DB_DATABASE}`
- Import SQL: `docker-compose exec mysql mysql -u${DB_USERNAME} -p${DB_DATABASE} < lex4sure.sql`

**Additional Services:**
- Mailpit (email testing): `http://localhost:8025`
- Redis CLI: `docker-compose exec redis redis-cli`
- Redis port: 6379

**Rebuild & Reset:**
- `docker-compose up -d --build` - Rebuild and start services
- `docker-compose down -v` - Stop and remove containers with volumes (⚠️ deletes data)
- `docker-compose restart` - Restart all services
- `docker-compose exec laravel.test php artisan migrate:fresh --seed` - Reset database

### Build & Test Commands
- Build frontend: `npm run build`
- Run tests: `./vendor/bin/phpunit` or `php artisan test`
- Laravel Pint (code formatting): `./vendor/bin/pint`

### Scheduled Tasks
Three commands run automatically (see `app/Console/Kernel.php`):
- `subscriptions:deactivate-expired` - runs every 10 minutes
- `user-to-punter-subscriptions:deactivate-expired` - runs every 10 minutes
- `shared-bets:clear-expired` - runs monthly on the 1st

## Architecture Overview

This is a Laravel 10 application with React + TypeScript frontend using Inertia.js for seamless SPA experience. The application is a betting calculator system with subscription-based access and three distinct user types.

### Core Framework Stack
- **Backend**: Laravel 10 (PHP 8.1+)
- **Frontend**: React 18 + TypeScript + Vite
- **Bridge**: Inertia.js (SPA without traditional API)
- **Styling**: Bootstrap 5 + React Bootstrap
- **Payment**: Paystack integration
- **Authentication**: Laravel Sanctum with multi-guard (web + admin)

### Authentication Architecture

**Three User Types** (defined in `RoleEnum`):
- `user` - Regular subscribers (default guard: 'web')
- `punter` - Bet providers (default guard: 'web')
- `admin` - Administrative users (separate guard: 'admin')

**Multi-Guard Setup** (`config/auth.php`):
- `web` guard - for users and punters (provider: 'users')
- `admin` guard - for admins (provider: 'admins')

**Middleware**:
- `Admin` middleware - protects admin routes using `auth()->guard('admin')`
- `RoleMiddleware` - enforces role-based access for users/punters
- `guest:admin` - prevents logged-in admins from accessing guest pages

**Route Separation**:
- Standard routes in `routes/web.php`
- Admin routes in `routes/admin.php` with `/admin` prefix

### Betting Modes & Calculators

Six calculator modes, each with dedicated controllers and some with service classes:
- **Safe Mode** (`SafeModeController`, `SafeModeService`)
- **Dutch Mode** (`DutchModeController`) - includes flexible variant
- **Stop Loss Mode** (`StopLossModeController`)
- **Dual Profit Mode** (`DualProfitModeService`)
- **Both Odds Profit** (`BothOddsProfitController`)
- **Risk Reward Simulator** (`RiskRewardSimulatorController`)
- **Cashout Helper** (separate feature)

### Subscription System

**Two-Level Subscription Model:**
1. **User-to-App Subscriptions** (`Subscription` model)
   - Controls access to betting calculator features
   - Protected by `EnsureUserHasActiveSubscription` middleware
   - Managed by `DeactivateExpiredSubscriptions` command

2. **User-to-Punter Subscriptions** (`UserToPunterSubscription` model)
   - Controls access to specific punter profiles/tips
   - Protected by `EnsureUserToPunterHasActiveSubscription` middleware
   - Managed by `DeactivateExpiredUserToPunterSubscriptions` command

**Subscription Plans** (defined in `SubscriptionPlanEnum`)

### Directory Structure
- `app/Actions/` - Business logic services (BetService, SafeModeService, DualProfitModeService)
- `app/Console/Commands/` - Custom artisan commands for scheduled tasks
- `app/Enums/` - Application enums (RoleEnum, BetModeEnum, BetResultEnum, ExpectedWinEnum, SubscriptionPlanEnum, AppPrefixEnum)
- `app/Http/Controllers/` - Laravel controllers organized by feature
- `app/Http/Middleware/` - Custom middleware (Admin, RoleMiddleware, subscription enforcement)
- `app/Models/` - Eloquent models with prefixed table names via `AppPrefixEnum`
- `app/Repositories/` - Data access layer
- `resources/js/Pages/` - React page components organized by feature (Auth, AdminPanel, UserDashboard, PunterDashboard, betting modes)
- `resources/js/Components/` - Reusable React components (form fields, result breakdowns, menus)
- `resources/js/Helpers/` - TypeScript utilities (cashout, currency, formValidators, calculateRiskProfile)

### Database Models & Relationships
- `User` - Main user accounts (uses prefixed table name from `AppPrefixEnum`)
- `Admin` - Admin accounts (separate table and model)
- `PunterProfile` - Extended profile for punters
- `Bet` - Betting records
- `BetStake` - Individual bet stakes
- `Subscription` - User subscription plans
- `UserToPunterSubscription` - User-to-punter relationships
- `Payment` - Payment records via Paystack
- `SharedBet` - Shareable bet calculations with expiry
- `Faq` - FAQ entries

### Key Features
- **Bet Sharing**: Expirable shareable links (`SharedBetController`, cleared monthly)
- **Referral System**: Tracked via `StoreReferralCode` middleware
- **Online Tracking**: `TrackOnlineUsers` middleware
- **Table Prefixing**: Models use `AppPrefixEnum` for dynamic table naming
- **Enum Trait**: `EnumToArray` trait for converting enums to arrays

## Testing Notes
- Default punter password: `Unlockme123`
- Uses PHPUnit for backend testing
- Test environment configured in `phpunit.xml`