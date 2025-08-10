-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Host: 127.0.0.1
-- Generation Time: Aug 10, 2025 at 12:10 PM
-- Server version: 10.4.32-MariaDB
-- PHP Version: 8.2.12

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `lex4sure`
--

-- --------------------------------------------------------

--
-- Table structure for table `failed_jobs`
--

CREATE TABLE `failed_jobs` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `uuid` varchar(255) NOT NULL,
  `connection` text NOT NULL,
  `queue` text NOT NULL,
  `payload` longtext NOT NULL,
  `exception` longtext NOT NULL,
  `failed_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `guests__faqs`
--

CREATE TABLE `guests__faqs` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `question` varchar(255) NOT NULL,
  `answer` varchar(255) NOT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `guests__faqs`
--

INSERT INTO `guests__faqs` (`id`, `question`, `answer`, `created_at`, `updated_at`) VALUES
(1, 'What is Lex4Sure?', 'Lex4Sure is a social prediction and betting strategy marketplace where expert punters showcase winning strategies and users subscribe to follow them.', '2025-08-09 00:30:03', '2025-08-09 00:30:03'),
(2, 'How do I subscribe to a punter?', 'Simply click \"Subscribe\" on the punter’s profile or betting tool page, choose your plan, and make payment to get full access to their bet tips and analytics.', '2025-08-09 00:30:03', '2025-08-09 00:30:03'),
(3, 'Can I trust the win rate shown?', 'Yes. All stats and win rates are auto-calculated based on actual betting history and are verified in real-time using our analytics engine.', '2025-08-09 00:30:03', '2025-08-09 00:30:03'),
(4, 'What payment methods are supported?', 'We support bank transfers, credit/debit cards, and local payment gateways for secure transactions.', '2025-08-09 00:30:03', '2025-08-09 00:30:03');

-- --------------------------------------------------------

--
-- Table structure for table `migrations`
--

CREATE TABLE `migrations` (
  `id` int(10) UNSIGNED NOT NULL,
  `migration` varchar(255) NOT NULL,
  `batch` int(11) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `migrations`
--

INSERT INTO `migrations` (`id`, `migration`, `batch`) VALUES
(1, '2014_10_12_000000_create_users_table', 1),
(2, '2014_10_12_100000_create_password_reset_tokens_table', 1),
(3, '2019_08_19_000000_create_failed_jobs_table', 1),
(4, '2019_12_14_000001_create_personal_access_tokens_table', 1),
(5, '2025_07_17_000000_create_payments_table', 1),
(6, '2025_07_17_171334_create_subscriptions_table', 1),
(7, '2025_07_30_191319_create_punter_profiles_table', 1),
(8, '2025_07_30_230715_create_user_to_punters_subscriptions_table', 1),
(9, '2025_07_31_025254_create_bets_table', 1),
(10, '2025_07_31_182635_create_bet_stakes_table', 1),
(11, '2025_08_04_182635_create_faq_table', 1),
(12, '2025_08_04_182635_create_shared_bets_table', 1);

-- --------------------------------------------------------

--
-- Table structure for table `password_reset_tokens`
--

CREATE TABLE `password_reset_tokens` (
  `email` varchar(255) NOT NULL,
  `token` varchar(255) NOT NULL,
  `created_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `personal_access_tokens`
--

CREATE TABLE `personal_access_tokens` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `tokenable_type` varchar(255) NOT NULL,
  `tokenable_id` bigint(20) UNSIGNED NOT NULL,
  `name` varchar(255) NOT NULL,
  `token` varchar(64) NOT NULL,
  `abilities` text DEFAULT NULL,
  `last_used_at` timestamp NULL DEFAULT NULL,
  `expires_at` timestamp NULL DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `punters__punter_bets`
--

CREATE TABLE `punters__punter_bets` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `punter_id` bigint(20) UNSIGNED NOT NULL,
  `home_team` varchar(255) NOT NULL,
  `away_team` varchar(255) NOT NULL,
  `league_title` varchar(255) DEFAULT NULL,
  `date_time` datetime NOT NULL,
  `gross_profit` varchar(255) DEFAULT NULL,
  `profit` varchar(255) DEFAULT NULL,
  `result` enum('win','lose','recovery','pending') NOT NULL DEFAULT 'pending',
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `punters__punter_bets`
--

INSERT INTO `punters__punter_bets` (`id`, `punter_id`, `home_team`, `away_team`, `league_title`, `date_time`, `gross_profit`, `profit`, `result`, `created_at`, `updated_at`) VALUES
(1, 3, 'Chelsea', 'Man. Utd', 'English Premier League', '2025-08-08 10:00:00', '40000', '15000', 'recovery', '2025-08-09 16:22:23', '2025-08-09 16:22:23'),
(2, 3, 'Man City', 'Liverpool', 'FA Cup', '2025-08-09 01:00:00', '50000', '20000', 'win', '2025-08-10 07:29:30', '2025-08-10 07:29:30'),
(3, 3, 'Arsenal', 'Newcastle United', 'Carabao Cup Final', '2025-08-09 01:00:00', '55000', '25000', 'win', '2025-08-10 07:30:19', '2025-08-10 07:30:19'),
(4, 5, 'Atletico  Madrid', 'Athletic Club', 'Spanish Laliga', '2025-08-09 08:00:00', '60000', '30000', 'win', '2025-08-10 07:38:46', '2025-08-10 07:38:46'),
(5, 5, 'Barcelona', 'Real Madrid', 'Spanish Laliga', '2025-08-09 11:00:00', '65000', '35000', 'win', '2025-08-10 07:39:30', '2025-08-10 07:39:30'),
(6, 5, 'Sevilla', 'Celta Vigo', 'Spanish Laliga', '2025-08-09 13:00:00', '0', '0', 'lose', '2025-08-10 07:40:22', '2025-08-10 07:40:22'),
(7, 7, 'AC Milan', 'Atalanta', 'Serie A', '2025-08-09 20:00:00', '70000', '40000', 'win', '2025-08-10 07:43:55', '2025-08-10 07:43:55'),
(8, 7, 'Bologna', 'Como', 'Serie A', '2025-08-09 20:00:00', '75000', '45000', 'win', '2025-08-10 07:44:51', '2025-08-10 07:44:51'),
(9, 7, 'Inter Milan', 'Juventus', 'Serie A', '2025-08-09 15:30:00', '80000', '50000', 'win', '2025-08-10 07:46:42', '2025-08-10 07:46:42'),
(10, 11, 'Chelsea', 'PSG', 'FIFA Club World Cup', '2025-08-09 11:00:00', '85000', '55000', 'win', '2025-08-10 09:02:41', '2025-08-10 09:02:41'),
(11, 12, 'Sporting FC', 'Benfica', 'UEFA Europa League', '2025-08-08 20:00:00', '90000', '60000', 'win', '2025-08-10 09:05:38', '2025-08-10 09:05:38'),
(12, 14, 'Napoli', 'Bayern Munich', 'UEFA Champions League', '2025-08-07 20:00:00', '95000', '65000', 'win', '2025-08-10 09:08:11', '2025-08-10 09:08:11');

-- --------------------------------------------------------

--
-- Table structure for table `punters__punter_bet_stakes`
--

CREATE TABLE `punters__punter_bet_stakes` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `bet_id` bigint(20) UNSIGNED NOT NULL,
  `bet_type` varchar(255) NOT NULL,
  `stake` decimal(10,2) NOT NULL,
  `odd` decimal(6,2) NOT NULL,
  `expected_win` enum('Low Win','High Win') DEFAULT NULL,
  `stoploss` double(8,2) UNSIGNED DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `punters__punter_bet_stakes`
--

INSERT INTO `punters__punter_bet_stakes` (`id`, `bet_id`, `bet_type`, `stake`, `odd`, `expected_win`, `stoploss`, `created_at`, `updated_at`) VALUES
(1, 1, 'Home Win', 25000.00, 2.50, NULL, 5000.00, '2025-08-09 16:22:23', '2025-08-09 16:22:23'),
(2, 2, 'Home Win', 25000.00, 2.50, 'Low Win', NULL, '2025-08-10 07:29:30', '2025-08-10 07:29:30'),
(3, 2, 'Away Win', 15000.00, 2.85, 'Low Win', NULL, '2025-08-10 07:29:30', '2025-08-10 07:29:30'),
(4, 3, 'Home Win', 15000.00, 2.50, NULL, NULL, '2025-08-10 07:30:19', '2025-08-10 07:30:19'),
(5, 3, 'Away Win', 5000.00, 2.85, NULL, NULL, '2025-08-10 07:30:19', '2025-08-10 07:30:19'),
(6, 4, 'Draw', 20000.00, 2.34, NULL, NULL, '2025-08-10 07:38:46', '2025-08-10 07:38:46'),
(7, 5, 'Home', 20000.00, 2.34, NULL, NULL, '2025-08-10 07:39:30', '2025-08-10 07:39:30'),
(8, 5, 'Away', 12000.00, 2.10, NULL, NULL, '2025-08-10 07:39:30', '2025-08-10 07:39:30'),
(9, 6, 'Away', 12000.00, 2.10, NULL, NULL, '2025-08-10 07:40:22', '2025-08-10 07:40:22'),
(10, 7, 'Home Win', 25000.00, 3.20, NULL, NULL, '2025-08-10 07:43:55', '2025-08-10 07:43:55'),
(11, 8, 'Home Win', 15000.00, 3.20, NULL, NULL, '2025-08-10 07:44:51', '2025-08-10 07:44:51'),
(12, 8, 'Away Win', 20000.00, 1.00, NULL, NULL, '2025-08-10 07:44:51', '2025-08-10 07:44:51'),
(13, 9, 'Home Win', 10000.00, 3.20, 'Low Win', NULL, '2025-08-10 07:46:42', '2025-08-10 07:46:42'),
(14, 9, 'Draw', 8000.00, 2.50, 'Low Win', NULL, '2025-08-10 07:46:42', '2025-08-10 07:46:42'),
(15, 10, 'Home Win', 30000.00, 4.30, NULL, NULL, '2025-08-10 09:02:41', '2025-08-10 09:02:41'),
(16, 11, 'Home Win', 30000.00, 2.50, NULL, NULL, '2025-08-10 09:05:38', '2025-08-10 09:05:38'),
(17, 11, 'Away Win', 40000.00, 2.76, NULL, NULL, '2025-08-10 09:05:38', '2025-08-10 09:05:38'),
(18, 12, 'Away Win', 40000.00, 3.40, NULL, NULL, '2025-08-10 09:08:11', '2025-08-10 09:08:11');

-- --------------------------------------------------------

--
-- Table structure for table `punters__shared_bets`
--

CREATE TABLE `punters__shared_bets` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `uuid` char(36) NOT NULL,
  `punter_id` bigint(20) UNSIGNED NOT NULL,
  `bet_mode` enum('dual_profit_mode','safe_mode','strict_dutch_mode','flexible_dutch_mode','stoploss_mode') NOT NULL,
  `settings_json` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_bin DEFAULT NULL CHECK (json_valid(`settings_json`)),
  `expires_at` timestamp NULL DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `punters__subscriptions`
--

CREATE TABLE `punters__subscriptions` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `user_id` bigint(20) UNSIGNED NOT NULL,
  `plan` enum('daily','weekly','monthly') NOT NULL,
  `amount` bigint(20) UNSIGNED NOT NULL,
  `is_active` tinyint(1) NOT NULL DEFAULT 1,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `punters__subscriptions`
--

INSERT INTO `punters__subscriptions` (`id`, `user_id`, `plan`, `amount`, `is_active`, `created_at`, `updated_at`) VALUES
(1, 3, 'weekly', 500, 1, '2025-08-09 16:21:37', '2025-08-09 16:21:37'),
(2, 5, 'weekly', 500, 1, '2025-08-10 07:36:48', '2025-08-10 07:36:48'),
(3, 7, 'monthly', 2000, 1, '2025-08-10 07:42:13', '2025-08-10 07:42:13'),
(4, 11, 'monthly', 2000, 1, '2025-08-10 09:01:19', '2025-08-10 09:01:19'),
(5, 12, 'weekly', 500, 1, '2025-08-10 09:04:25', '2025-08-10 09:04:25'),
(6, 14, 'weekly', 500, 1, '2025-08-10 09:07:09', '2025-08-10 09:07:09');

-- --------------------------------------------------------

--
-- Table structure for table `users__payments`
--

CREATE TABLE `users__payments` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `user_id` bigint(20) UNSIGNED NOT NULL,
  `payment_id` varchar(255) NOT NULL,
  `product_name` varchar(255) NOT NULL DEFAULT 'lex4sure odds',
  `amount` bigint(20) UNSIGNED NOT NULL,
  `currency` varchar(255) NOT NULL DEFAULT 'NGN',
  `payment_status` varchar(255) NOT NULL,
  `payment_method` varchar(255) NOT NULL,
  `verification` varchar(255) NOT NULL DEFAULT 'processing',
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `users__payments`
--

INSERT INTO `users__payments` (`id`, `user_id`, `payment_id`, `product_name`, `amount`, `currency`, `payment_status`, `payment_method`, `verification`, `created_at`, `updated_at`) VALUES
(1, 3, 'T510180567339034', 'lex4sure odds', 5000, 'NGN', 'success', 'card', 'processing', '2025-08-09 16:21:30', '2025-08-09 16:21:30'),
(2, 1, 'T260972027389689', 'lex4sure odds', 5000, 'NGN', 'success', 'card', 'processing', '2025-08-09 16:26:07', '2025-08-09 16:26:07'),
(3, 5, 'T451673029520058', 'lex4sure odds', 5000, 'NGN', 'success', 'card', 'processing', '2025-08-10 07:34:47', '2025-08-10 07:34:47'),
(4, 7, 'T958413304146389', 'lex4sure odds', 3000, 'NGN', 'success', 'card', 'processing', '2025-08-10 07:42:02', '2025-08-10 07:42:02'),
(5, 11, 'T966606435923104', 'lex4sure odds', 4000, 'NGN', 'success', 'card', 'processing', '2025-08-10 08:59:55', '2025-08-10 08:59:55'),
(6, 12, 'T548467688381896', 'lex4sure odds', 3000, 'NGN', 'success', 'card', 'processing', '2025-08-10 09:04:18', '2025-08-10 09:04:18'),
(7, 14, 'T863233387656520', 'lex4sure odds', 2500, 'NGN', 'success', 'card', 'processing', '2025-08-10 09:07:02', '2025-08-10 09:07:02');

-- --------------------------------------------------------

--
-- Table structure for table `users__punter_profiles`
--

CREATE TABLE `users__punter_profiles` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `user_id` bigint(20) UNSIGNED NOT NULL,
  `bio` text DEFAULT NULL,
  `avatar_url` varchar(255) DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `users__punter_profiles`
--

INSERT INTO `users__punter_profiles` (`id`, `user_id`, `bio`, `avatar_url`, `created_at`, `updated_at`) VALUES
(1, 3, 'Professional football analyst!', 'avatars/default.png', '2025-08-09 00:29:53', '2025-08-09 00:29:53'),
(2, 4, 'Professional football analyst!', 'avatars/default.png', '2025-08-09 00:29:53', '2025-08-09 00:29:53'),
(3, 5, 'Professional football analyst!', 'avatars/default.png', '2025-08-09 00:29:54', '2025-08-09 00:29:54'),
(4, 6, 'Professional football analyst!', 'avatars/default.png', '2025-08-09 00:29:54', '2025-08-09 00:29:54'),
(5, 7, 'Professional football analyst!', 'avatars/default.png', '2025-08-09 00:29:54', '2025-08-09 00:29:54'),
(6, 8, 'Professional football analyst!', 'avatars/default.png', '2025-08-09 00:29:54', '2025-08-09 00:29:54'),
(7, 9, 'Professional football analyst!', 'avatars/default.png', '2025-08-09 00:29:55', '2025-08-09 00:29:55'),
(8, 10, 'Professional football analyst!', 'avatars/default.png', '2025-08-09 00:29:55', '2025-08-09 00:29:55'),
(9, 11, 'Professional football analyst!', 'avatars/default.png', '2025-08-09 00:29:55', '2025-08-09 00:29:55'),
(10, 12, 'Professional football analyst!', 'avatars/default.png', '2025-08-09 00:29:55', '2025-08-09 00:29:55'),
(11, 13, 'Professional football analyst!', 'avatars/default.png', '2025-08-09 00:29:56', '2025-08-09 00:29:56'),
(12, 14, 'Professional football analyst!', 'avatars/default.png', '2025-08-09 00:29:56', '2025-08-09 00:29:56'),
(13, 15, 'Professional football analyst!', 'avatars/default.png', '2025-08-09 00:29:56', '2025-08-09 00:29:56'),
(14, 16, 'Professional football analyst!', 'avatars/default.png', '2025-08-09 00:29:56', '2025-08-09 00:29:56'),
(15, 17, 'Professional football analyst!', 'avatars/default.png', '2025-08-09 00:29:57', '2025-08-09 00:29:57'),
(16, 18, 'Professional football analyst!', 'avatars/default.png', '2025-08-09 00:29:57', '2025-08-09 00:29:57'),
(17, 19, 'Professional football analyst!', 'avatars/default.png', '2025-08-09 00:29:57', '2025-08-09 00:29:57'),
(18, 20, 'Professional football analyst!', 'avatars/default.png', '2025-08-09 00:29:57', '2025-08-09 00:29:57'),
(19, 21, 'Professional football analyst!', 'avatars/default.png', '2025-08-09 00:29:58', '2025-08-09 00:29:58'),
(20, 22, 'Professional football analyst!', 'avatars/default.png', '2025-08-09 00:29:58', '2025-08-09 00:29:58'),
(21, 23, 'Professional football analyst!', 'avatars/default.png', '2025-08-09 00:29:58', '2025-08-09 00:29:58'),
(22, 24, 'Professional football analyst!', 'avatars/default.png', '2025-08-09 00:29:58', '2025-08-09 00:29:58'),
(23, 25, 'Professional football analyst!', 'avatars/default.png', '2025-08-09 00:29:59', '2025-08-09 00:29:59'),
(24, 26, 'Professional football analyst!', 'avatars/default.png', '2025-08-09 00:29:59', '2025-08-09 00:29:59'),
(25, 27, 'Professional football analyst!', 'avatars/default.png', '2025-08-09 00:29:59', '2025-08-09 00:29:59'),
(26, 28, 'Professional football analyst!', 'avatars/default.png', '2025-08-09 00:29:59', '2025-08-09 00:29:59'),
(27, 29, 'Professional football analyst!', 'avatars/default.png', '2025-08-09 00:30:00', '2025-08-09 00:30:00'),
(28, 30, 'Professional football analyst!', 'avatars/default.png', '2025-08-09 00:30:00', '2025-08-09 00:30:00'),
(29, 31, 'Professional football analyst!', 'avatars/default.png', '2025-08-09 00:30:00', '2025-08-09 00:30:00'),
(30, 32, 'Professional football analyst!', 'avatars/default.png', '2025-08-09 00:30:00', '2025-08-09 00:30:00'),
(31, 33, 'Professional football analyst!', 'avatars/default.png', '2025-08-09 00:30:01', '2025-08-09 00:30:01'),
(32, 34, 'Professional football analyst!', 'avatars/default.png', '2025-08-09 00:30:01', '2025-08-09 00:30:01'),
(33, 35, 'Professional football analyst!', 'avatars/default.png', '2025-08-09 00:30:01', '2025-08-09 00:30:01'),
(34, 36, 'Professional football analyst!', 'avatars/default.png', '2025-08-09 00:30:01', '2025-08-09 00:30:01'),
(35, 37, 'Professional football analyst!', 'avatars/default.png', '2025-08-09 00:30:02', '2025-08-09 00:30:02'),
(36, 38, 'Professional football analyst!', 'avatars/default.png', '2025-08-09 00:30:02', '2025-08-09 00:30:02'),
(37, 39, 'Professional football analyst!', 'avatars/default.png', '2025-08-09 00:30:02', '2025-08-09 00:30:02'),
(38, 40, 'Professional football analyst!', 'avatars/default.png', '2025-08-09 00:30:02', '2025-08-09 00:30:02'),
(39, 41, 'Professional football analyst!', 'avatars/default.png', '2025-08-09 00:30:03', '2025-08-09 00:30:03'),
(40, 42, 'Professional football analyst!', 'avatars/default.png', '2025-08-09 00:30:03', '2025-08-09 00:30:03');

-- --------------------------------------------------------

--
-- Table structure for table `users__subscriptions`
--

CREATE TABLE `users__subscriptions` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `user_id` bigint(20) UNSIGNED NOT NULL,
  `punter_id` bigint(20) UNSIGNED NOT NULL,
  `plan` enum('daily','weekly','monthly') NOT NULL,
  `amount` bigint(20) UNSIGNED NOT NULL,
  `is_active` tinyint(1) NOT NULL DEFAULT 1,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `users__subscriptions`
--

INSERT INTO `users__subscriptions` (`id`, `user_id`, `punter_id`, `plan`, `amount`, `is_active`, `created_at`, `updated_at`) VALUES
(1, 1, 3, 'weekly', 1000, 1, '2025-08-09 16:26:18', '2025-08-09 16:26:18');

-- --------------------------------------------------------

--
-- Table structure for table `users__users`
--

CREATE TABLE `users__users` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `username` varchar(255) NOT NULL,
  `first_name` varchar(255) DEFAULT NULL,
  `last_name` varchar(255) DEFAULT NULL,
  `email` varchar(255) NOT NULL,
  `password` varchar(255) NOT NULL,
  `role` enum('user','punter','admin') NOT NULL DEFAULT 'user',
  `account_holder` varchar(255) DEFAULT NULL,
  `account_number` bigint(20) UNSIGNED DEFAULT NULL,
  `bank_name` varchar(255) DEFAULT NULL,
  `referral_code` varchar(255) DEFAULT NULL,
  `referred_by` bigint(20) UNSIGNED DEFAULT NULL,
  `email_verified_at` timestamp NULL DEFAULT NULL,
  `remember_token` varchar(100) DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `users__users`
--

INSERT INTO `users__users` (`id`, `username`, `first_name`, `last_name`, `email`, `password`, `role`, `account_holder`, `account_number`, `bank_name`, `referral_code`, `referred_by`, `email_verified_at`, `remember_token`, `created_at`, `updated_at`) VALUES
(1, 'user', 'User', 'Test', 'user@gmail.com', '$2y$12$47BLcwH5ngr8ySuMVFw69uhct5oz.y8Og3iH0Ljs0sQozZEDM.Ju.', 'user', NULL, NULL, NULL, 'user', NULL, NULL, NULL, '2025-08-09 00:29:53', '2025-08-09 00:29:53'),
(2, 'admin', 'Admin', 'Test', 'lex4ure@gmail.com', '$2y$12$JHPKUyHld8IdGP54cn1FmOV2ONBDrd450youS54ndlRVyykOjufma', 'admin', NULL, NULL, NULL, 'admin', NULL, NULL, NULL, '2025-08-09 00:29:53', '2025-08-09 00:29:53'),
(3, 'punter', 'Punter', 'Test', 'punter@gmail.com', '$2y$12$D3hIqEUC3gRlG.BUkqcInOSD.UY16QX3R/wwgeftqUHEg60IFrLYK', 'punter', NULL, NULL, NULL, 'punter', NULL, NULL, NULL, '2025-08-09 00:29:53', '2025-08-09 00:29:53'),
(4, 'punter2', 'Punter2', 'Test', 'punter2@gmail.com', '$2y$12$YJOAF00SzwopW741RI/wDOxYAZvGvGDC30u1WjWWRbZgq6Wfzz6eu', 'punter', NULL, NULL, NULL, 'punter2', NULL, NULL, NULL, '2025-08-09 00:29:53', '2025-08-09 00:29:53'),
(5, 'punter3', 'Punter3', 'Test', 'punter3@gmail.com', '$2y$12$bvjrkf6GAFUw7zant2RJPeZFC0BL0KmiHXG.zNpa1rk8Tu5rHFjW6', 'punter', NULL, NULL, NULL, 'punter3', NULL, NULL, NULL, '2025-08-09 00:29:54', '2025-08-09 00:29:54'),
(6, 'punter4', 'Punter4', 'Test', 'punter4@gmail.com', '$2y$12$gaMzfH338rBXCrQARNvI2u4EZ4Dzp4N0NgEAagiHBXka5n.k2VRN2', 'punter', NULL, NULL, NULL, 'punter4', NULL, NULL, NULL, '2025-08-09 00:29:54', '2025-08-09 00:29:54'),
(7, 'punter5', 'Punter5', 'Test', 'punter5@gmail.com', '$2y$12$iCc6TS.//WG67m6Hkvfmc.e3U5s8UNIPvXrLewre.8TsbwvT23Y9m', 'punter', NULL, NULL, NULL, 'punter5', NULL, NULL, NULL, '2025-08-09 00:29:54', '2025-08-09 00:29:54'),
(8, 'punter6', 'Punter6', 'Test', 'punter6@gmail.com', '$2y$12$5355B1FXD50h6Eb2zoECee7gGjzIKm67hIK78/raZ1jdpgVOH3zD.', 'punter', NULL, NULL, NULL, 'punter6', NULL, NULL, NULL, '2025-08-09 00:29:54', '2025-08-09 00:29:54'),
(9, 'punter7', 'Punter7', 'Test', 'punter7@gmail.com', '$2y$12$/kkId0Os3riuVNtIZvPg2ebzR.DwfpFzFYkCgsUoH7kdUkcrViia2', 'punter', NULL, NULL, NULL, 'punter7', NULL, NULL, NULL, '2025-08-09 00:29:55', '2025-08-09 00:29:55'),
(10, 'punter8', 'Punter8', 'Test', 'punter8@gmail.com', '$2y$12$yCoBS/CUb9Eczo/uzaGEPO11Zxmyw0hdZfc72SC.bW..0KokZK7iK', 'punter', NULL, NULL, NULL, 'punter8', NULL, NULL, NULL, '2025-08-09 00:29:55', '2025-08-09 00:29:55'),
(11, 'punter9', 'Punter9', 'Test', 'punter9@gmail.com', '$2y$12$C163HKXVnYpx2DF/54WWFuiGSizZ.suTcbK1HnEHC3Bhc48t85Lo6', 'punter', NULL, NULL, NULL, 'punter9', NULL, NULL, NULL, '2025-08-09 00:29:55', '2025-08-09 00:29:55'),
(12, 'punter10', 'Punter10', 'Test', 'punter10@gmail.com', '$2y$12$7X/K1Q.Gi3OyO2AG2HZtrecOrvy47/NQV/Ubg3UVqNQQQR8OELml2', 'punter', NULL, NULL, NULL, 'punter10', NULL, NULL, NULL, '2025-08-09 00:29:55', '2025-08-09 00:29:55'),
(13, 'punter11', 'Punter11', 'Test', 'punter11@gmail.com', '$2y$12$CJtbydG63zpMfsmP8KZ8/uKhH3WoWorU5YaUYOStNRu84NivzAWhe', 'punter', NULL, NULL, NULL, 'punter11', NULL, NULL, NULL, '2025-08-09 00:29:56', '2025-08-09 00:29:56'),
(14, 'punter12', 'Punter12', 'Test', 'punter12@gmail.com', '$2y$12$v4LOwbCkC26qKUpuB0hCDe5Kh1b8USyshMmLB7J75IMwKzaLp63iK', 'punter', NULL, NULL, NULL, 'punter12', NULL, NULL, NULL, '2025-08-09 00:29:56', '2025-08-09 00:29:56'),
(15, 'punter13', 'Punter13', 'Test', 'punter13@gmail.com', '$2y$12$X/h/2e3I2N.Bv0Qyf/bIq.bnQ1DDRBsU0TJEerGaKJd/cNd4HkIgO', 'punter', NULL, NULL, NULL, 'punter13', NULL, NULL, NULL, '2025-08-09 00:29:56', '2025-08-09 00:29:56'),
(16, 'punter14', 'Punter14', 'Test', 'punter14@gmail.com', '$2y$12$.pPSth8ncMx5N4QrhR/JWeb3jeubwd2v.fezO9cm7HJTeyYrrSa/.', 'punter', NULL, NULL, NULL, 'punter14', NULL, NULL, NULL, '2025-08-09 00:29:56', '2025-08-09 00:29:56'),
(17, 'punter15', 'Punter15', 'Test', 'punter15@gmail.com', '$2y$12$7nWDPUx3xIlCsSm5KE6a0.Eb6poAyClRNRXcbJNSD4Og.ZB5osicq', 'punter', NULL, NULL, NULL, 'punter15', NULL, NULL, NULL, '2025-08-09 00:29:57', '2025-08-09 00:29:57'),
(18, 'punter16', 'Punter16', 'Test', 'punter16@gmail.com', '$2y$12$qX9XTzSWAXet9uDUo8csCOxVuQP3hdrBsqIfpzkhqxo8PcOxr57vu', 'punter', NULL, NULL, NULL, 'punter16', NULL, NULL, NULL, '2025-08-09 00:29:57', '2025-08-09 00:29:57'),
(19, 'punter17', 'Punter17', 'Test', 'punter17@gmail.com', '$2y$12$kb86Hgib.RJZnbE7ae0BqOA5f5L5sh9jvWyoh/X5mAheCW41fvCO6', 'punter', NULL, NULL, NULL, 'punter17', NULL, NULL, NULL, '2025-08-09 00:29:57', '2025-08-09 00:29:57'),
(20, 'punter18', 'Punter18', 'Test', 'punter18@gmail.com', '$2y$12$YgpyoX/N.mTzxF6Henej6.xR2/aHK9xWkwuO9Sye37SdA/Rpymy2C', 'punter', NULL, NULL, NULL, 'punter18', NULL, NULL, NULL, '2025-08-09 00:29:57', '2025-08-09 00:29:57'),
(21, 'punter19', 'Punter19', 'Test', 'punter19@gmail.com', '$2y$12$tU4An8N765BX7.N0UejTteki7l413YpH.Ub6Er7I89gNjcgsX7GHW', 'punter', NULL, NULL, NULL, 'punter19', NULL, NULL, NULL, '2025-08-09 00:29:58', '2025-08-09 00:29:58'),
(22, 'punter20', 'Punter20', 'Test', 'punter20@gmail.com', '$2y$12$hFaumYESbD/JTk4p9Av7.OMrcHRZ1ImqfQ2.P5H0uvcbV3BKOjhaG', 'punter', NULL, NULL, NULL, 'punter20', NULL, NULL, NULL, '2025-08-09 00:29:58', '2025-08-09 00:29:58'),
(23, 'punter21', 'Punter21', 'Test', 'punter21@gmail.com', '$2y$12$.rj0CFDo3jaM43mZ0eTlNexqYhvzFu1F.dTbMT.oSU/5Na2L6gmk2', 'punter', NULL, NULL, NULL, 'punter21', NULL, NULL, NULL, '2025-08-09 00:29:58', '2025-08-09 00:29:58'),
(24, 'punter22', 'Punter22', 'Test', 'punter22@gmail.com', '$2y$12$gqaG5MOMonEK.AZBhQBJXOQEmZ3AzQ6sDJof.FlnAqQe2ydXaZ3uG', 'punter', NULL, NULL, NULL, 'punter22', NULL, NULL, NULL, '2025-08-09 00:29:58', '2025-08-09 00:29:58'),
(25, 'punter23', 'Punter23', 'Test', 'punter23@gmail.com', '$2y$12$ApL/Pr4CQF7wbrQIYVS23eknrjOUnwVz0hvqq32BmcQVTX4faLuQ6', 'punter', NULL, NULL, NULL, 'punter23', NULL, NULL, NULL, '2025-08-09 00:29:59', '2025-08-09 00:29:59'),
(26, 'punter24', 'Punter24', 'Test', 'punter24@gmail.com', '$2y$12$HujVjTmKmkbEpeoeD.NQBeEu8abGwYb1HtkY1bDOmcqbdsocIaiVK', 'punter', NULL, NULL, NULL, 'punter24', NULL, NULL, NULL, '2025-08-09 00:29:59', '2025-08-09 00:29:59'),
(27, 'punter25', 'Punter25', 'Test', 'punter25@gmail.com', '$2y$12$8s1nNYn3cGkm.M4JuAjrkeEbsJYcnin5Pi0teZxgNfnmg005aF3L.', 'punter', NULL, NULL, NULL, 'punter25', NULL, NULL, NULL, '2025-08-09 00:29:59', '2025-08-09 00:29:59'),
(28, 'punter26', 'Punter26', 'Test', 'punter26@gmail.com', '$2y$12$JyTDRzU0No5ZjpZvLmf4bOaUDoJcKiNDUg7nPYbNoBXedtHkQX3xO', 'punter', NULL, NULL, NULL, 'punter26', NULL, NULL, NULL, '2025-08-09 00:29:59', '2025-08-09 00:29:59'),
(29, 'punter27', 'Punter27', 'Test', 'punter27@gmail.com', '$2y$12$XgTKSWd5K3fgOqrxIIOFme1Kiwpv8iumZwfGUYfuJc/Uk3DlHYvmG', 'punter', NULL, NULL, NULL, 'punter27', NULL, NULL, NULL, '2025-08-09 00:30:00', '2025-08-09 00:30:00'),
(30, 'punter28', 'Punter28', 'Test', 'punter28@gmail.com', '$2y$12$EK6MyA0cd4tllU3ZsgJ/8e8NKSBdKUfxEy2Rh8iLySCi00I7E/VqO', 'punter', NULL, NULL, NULL, 'punter28', NULL, NULL, NULL, '2025-08-09 00:30:00', '2025-08-09 00:30:00'),
(31, 'punter29', 'Punter29', 'Test', 'punter29@gmail.com', '$2y$12$gS9zPQge8JyYcXLJR4kJyuXLwxtLEsgbI5t6cpt/o36zmi9yBr8.O', 'punter', NULL, NULL, NULL, 'punter29', NULL, NULL, NULL, '2025-08-09 00:30:00', '2025-08-09 00:30:00'),
(32, 'punter30', 'Punter30', 'Test', 'punter30@gmail.com', '$2y$12$ph9ntHCsOehSTTAsmcJadeB.cvZ7I/Uikg1aT7fBrp6MRgh4O2iNe', 'punter', NULL, NULL, NULL, 'punter30', NULL, NULL, NULL, '2025-08-09 00:30:00', '2025-08-09 00:30:00'),
(33, 'punter31', 'Punter31', 'Test', 'punter31@gmail.com', '$2y$12$WuTYpUTLidsN2aEmkZuf4O72VYBECizdB14sfHylpYckkGqfeiWuq', 'punter', NULL, NULL, NULL, 'punter31', NULL, NULL, NULL, '2025-08-09 00:30:01', '2025-08-09 00:30:01'),
(34, 'punter32', 'Punter32', 'Test', 'punter32@gmail.com', '$2y$12$U/15X375HJpkVYirEuSOV.kMMuVvyuhQ5FRukMI7VOaxvmRDfBsSS', 'punter', NULL, NULL, NULL, 'punter32', NULL, NULL, NULL, '2025-08-09 00:30:01', '2025-08-09 00:30:01'),
(35, 'punter33', 'Punter33', 'Test', 'punter33@gmail.com', '$2y$12$SM3CNdhESB00DREbWCDmgOvI9Nl1XzPpvdvLUQ4LAl4o.Cui4R9m.', 'punter', NULL, NULL, NULL, 'punter33', NULL, NULL, NULL, '2025-08-09 00:30:01', '2025-08-09 00:30:01'),
(36, 'punter34', 'Punter34', 'Test', 'punter34@gmail.com', '$2y$12$W5CISeqhUiSEi/Kj3G/LMOVSDQ6Vm2lUHZVE.B7LVibVOHFXvpfhK', 'punter', NULL, NULL, NULL, 'punter34', NULL, NULL, NULL, '2025-08-09 00:30:01', '2025-08-09 00:30:01'),
(37, 'punter35', 'Punter35', 'Test', 'punter35@gmail.com', '$2y$12$9XBwoMlhGT5DUgRW3jxWpu3om.qqY/SIebJqP68OvDDHwa.MA3zG2', 'punter', NULL, NULL, NULL, 'punter35', NULL, NULL, NULL, '2025-08-09 00:30:02', '2025-08-09 00:30:02'),
(38, 'punter36', 'Punter36', 'Test', 'punter36@gmail.com', '$2y$12$/L1u1JEMSRo31LW/oxa4VuB8MH8tFJkNbZ71eRr3/jEHiV6QnL.u6', 'punter', NULL, NULL, NULL, 'punter36', NULL, NULL, NULL, '2025-08-09 00:30:02', '2025-08-09 00:30:02'),
(39, 'punter37', 'Punter37', 'Test', 'punter37@gmail.com', '$2y$12$QGxolxAPtrPnO28YQcVRNeKHcoYXb7LOQyfM1wo8EAE977sBLVRmW', 'punter', NULL, NULL, NULL, 'punter37', NULL, NULL, NULL, '2025-08-09 00:30:02', '2025-08-09 00:30:02'),
(40, 'punter38', 'Punter38', 'Test', 'punter38@gmail.com', '$2y$12$YN20.3F3HqqxWJxf8m3qT.OAzC3Y7AlSyPC8LcWkBtGf7qPtPfOO.', 'punter', NULL, NULL, NULL, 'punter38', NULL, NULL, NULL, '2025-08-09 00:30:02', '2025-08-09 00:30:02'),
(41, 'punter39', 'Punter39', 'Test', 'punter39@gmail.com', '$2y$12$hzOsnazaqd/ZPD2ESnoEde4cdD/sHQJu73DK.GjMM.OxqTtA2jgda', 'punter', NULL, NULL, NULL, 'punter39', NULL, NULL, NULL, '2025-08-09 00:30:03', '2025-08-09 00:30:03'),
(42, 'punter40', 'Punter40', 'Test', 'punter40@gmail.com', '$2y$12$AjvJ2kRmysxo7/vbc6gmsOLVmw3WqZXoefZWh1C4dTqz.lSpUor0K', 'punter', NULL, NULL, NULL, 'punter40', NULL, NULL, NULL, '2025-08-09 00:30:03', '2025-08-09 00:30:03'),
(43, 'user2', NULL, NULL, 'user2@gmail.com', '$2y$12$NSQVfxrU96J21W0oQceUmOmXqe6WOM0ydu1b8nMLwRax.MggqxkLa', 'user', NULL, NULL, NULL, 'user2', NULL, NULL, NULL, '2025-08-09 19:07:53', '2025-08-09 19:07:53');

--
-- Indexes for dumped tables
--

--
-- Indexes for table `failed_jobs`
--
ALTER TABLE `failed_jobs`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `failed_jobs_uuid_unique` (`uuid`);

--
-- Indexes for table `guests__faqs`
--
ALTER TABLE `guests__faqs`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `migrations`
--
ALTER TABLE `migrations`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `password_reset_tokens`
--
ALTER TABLE `password_reset_tokens`
  ADD PRIMARY KEY (`email`);

--
-- Indexes for table `personal_access_tokens`
--
ALTER TABLE `personal_access_tokens`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `personal_access_tokens_token_unique` (`token`),
  ADD KEY `personal_access_tokens_tokenable_type_tokenable_id_index` (`tokenable_type`,`tokenable_id`);

--
-- Indexes for table `punters__punter_bets`
--
ALTER TABLE `punters__punter_bets`
  ADD PRIMARY KEY (`id`),
  ADD KEY `punters__punter_bets_punter_id_foreign` (`punter_id`);

--
-- Indexes for table `punters__punter_bet_stakes`
--
ALTER TABLE `punters__punter_bet_stakes`
  ADD PRIMARY KEY (`id`),
  ADD KEY `punters__punter_bet_stakes_bet_id_foreign` (`bet_id`);

--
-- Indexes for table `punters__shared_bets`
--
ALTER TABLE `punters__shared_bets`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `punters__shared_bets_uuid_unique` (`uuid`),
  ADD KEY `punters__shared_bets_punter_id_foreign` (`punter_id`);

--
-- Indexes for table `punters__subscriptions`
--
ALTER TABLE `punters__subscriptions`
  ADD PRIMARY KEY (`id`),
  ADD KEY `punters__subscriptions_user_id_foreign` (`user_id`);

--
-- Indexes for table `users__payments`
--
ALTER TABLE `users__payments`
  ADD PRIMARY KEY (`id`),
  ADD KEY `users__payments_user_id_foreign` (`user_id`);

--
-- Indexes for table `users__punter_profiles`
--
ALTER TABLE `users__punter_profiles`
  ADD PRIMARY KEY (`id`),
  ADD KEY `users__punter_profiles_user_id_foreign` (`user_id`);

--
-- Indexes for table `users__subscriptions`
--
ALTER TABLE `users__subscriptions`
  ADD PRIMARY KEY (`id`),
  ADD KEY `users__subscriptions_user_id_foreign` (`user_id`),
  ADD KEY `users__subscriptions_punter_id_foreign` (`punter_id`);

--
-- Indexes for table `users__users`
--
ALTER TABLE `users__users`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `users__users_username_unique` (`username`),
  ADD UNIQUE KEY `users__users_email_unique` (`email`),
  ADD UNIQUE KEY `users__users_referral_code_unique` (`referral_code`),
  ADD KEY `users__users_referred_by_index` (`referred_by`);

--
-- AUTO_INCREMENT for dumped tables
--

--
-- AUTO_INCREMENT for table `failed_jobs`
--
ALTER TABLE `failed_jobs`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `guests__faqs`
--
ALTER TABLE `guests__faqs`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=5;

--
-- AUTO_INCREMENT for table `migrations`
--
ALTER TABLE `migrations`
  MODIFY `id` int(10) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=13;

--
-- AUTO_INCREMENT for table `personal_access_tokens`
--
ALTER TABLE `personal_access_tokens`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `punters__punter_bets`
--
ALTER TABLE `punters__punter_bets`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=13;

--
-- AUTO_INCREMENT for table `punters__punter_bet_stakes`
--
ALTER TABLE `punters__punter_bet_stakes`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=19;

--
-- AUTO_INCREMENT for table `punters__shared_bets`
--
ALTER TABLE `punters__shared_bets`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=3;

--
-- AUTO_INCREMENT for table `punters__subscriptions`
--
ALTER TABLE `punters__subscriptions`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=7;

--
-- AUTO_INCREMENT for table `users__payments`
--
ALTER TABLE `users__payments`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=8;

--
-- AUTO_INCREMENT for table `users__punter_profiles`
--
ALTER TABLE `users__punter_profiles`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=41;

--
-- AUTO_INCREMENT for table `users__subscriptions`
--
ALTER TABLE `users__subscriptions`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=2;

--
-- AUTO_INCREMENT for table `users__users`
--
ALTER TABLE `users__users`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=44;

--
-- Constraints for dumped tables
--

--
-- Constraints for table `punters__punter_bets`
--
ALTER TABLE `punters__punter_bets`
  ADD CONSTRAINT `punters__punter_bets_punter_id_foreign` FOREIGN KEY (`punter_id`) REFERENCES `users__users` (`id`) ON DELETE CASCADE;

--
-- Constraints for table `punters__punter_bet_stakes`
--
ALTER TABLE `punters__punter_bet_stakes`
  ADD CONSTRAINT `punters__punter_bet_stakes_bet_id_foreign` FOREIGN KEY (`bet_id`) REFERENCES `punters__punter_bets` (`id`) ON DELETE CASCADE;

--
-- Constraints for table `punters__shared_bets`
--
ALTER TABLE `punters__shared_bets`
  ADD CONSTRAINT `punters__shared_bets_punter_id_foreign` FOREIGN KEY (`punter_id`) REFERENCES `users__users` (`id`) ON DELETE CASCADE;

--
-- Constraints for table `punters__subscriptions`
--
ALTER TABLE `punters__subscriptions`
  ADD CONSTRAINT `punters__subscriptions_user_id_foreign` FOREIGN KEY (`user_id`) REFERENCES `users__users` (`id`) ON DELETE CASCADE;

--
-- Constraints for table `users__payments`
--
ALTER TABLE `users__payments`
  ADD CONSTRAINT `users__payments_user_id_foreign` FOREIGN KEY (`user_id`) REFERENCES `users__users` (`id`) ON DELETE CASCADE;

--
-- Constraints for table `users__punter_profiles`
--
ALTER TABLE `users__punter_profiles`
  ADD CONSTRAINT `users__punter_profiles_user_id_foreign` FOREIGN KEY (`user_id`) REFERENCES `users__users` (`id`) ON DELETE CASCADE;

--
-- Constraints for table `users__subscriptions`
--
ALTER TABLE `users__subscriptions`
  ADD CONSTRAINT `users__subscriptions_punter_id_foreign` FOREIGN KEY (`punter_id`) REFERENCES `users__users` (`id`) ON DELETE CASCADE,
  ADD CONSTRAINT `users__subscriptions_user_id_foreign` FOREIGN KEY (`user_id`) REFERENCES `users__users` (`id`) ON DELETE CASCADE;

--
-- Constraints for table `users__users`
--
ALTER TABLE `users__users`
  ADD CONSTRAINT `users__users_referred_by_foreign` FOREIGN KEY (`referred_by`) REFERENCES `users__users` (`id`) ON DELETE SET NULL;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
