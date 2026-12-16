-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Host: 127.0.0.1
-- Generation Time: Dec 16, 2026 at 12:48 PM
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
-- Database: `task_management_system`
--

-- --------------------------------------------------------

--
-- Table structure for table `revoked_tokens`
--

CREATE TABLE `revoked_tokens` (
  `id` int(10) UNSIGNED NOT NULL,
  `token_hash` char(64) NOT NULL,
  `expires_at` datetime NOT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `revoked_tokens`
--

INSERT INTO `revoked_tokens` (`id`, `token_hash`, `expires_at`, `created_at`) VALUES
(1, '5802b5c5fdf83c13575f00ee6a58d9753a339bf63b644dd66fc8845262747037', '2026-12-16 15:46:49', '2026-12-16 10:00:30'),
(2, 'e58160a5631c177deb4a74d6e40fcf65859132d33d431fe836f4ef08dfa128eb', '2026-12-16 16:58:56', '2026-12-16 11:25:27'),
(3, '84d2cc39d07c9f819841e97ffb71d51f991ecd9234ebf0dfd15fa9077da3ceb6', '2026-12-16 17:28:36', '2026-12-16 11:28:50'),
(4, '9fd611158703e93fe89ce8ffadaa54ad882db02ea466072f982c2c9e66c05ef2', '2026-12-16 17:28:52', '2026-12-16 11:30:07'),
(5, '44c79e4303dc853e69decc68fba314248c3b930523642cf456c511efb3186263', '2026-12-16 17:30:18', '2026-12-16 11:30:33'),
(6, 'ccf9fe1845695f5dd636991fb58ff83dee9a7af5b4745f5d1301660c65c5aba2', '2026-12-16 17:30:36', '2026-12-16 11:30:54'),
(7, 'f75f7e1f57599d3f4fe8848a5db1b1c746ee670a8601a881c2443651c4e62c69', '2026-12-16 17:30:58', '2026-12-16 11:31:20'),
(8, '62df4c9c53fcb313460fd22bb87b1033e1cf1ece1d25a3916ae29d5b06786fc5', '2026-12-16 17:31:25', '2026-12-16 11:32:27'),
(9, 'a6d10197772d7f40313c1345bf063a4d1a61ca3d7e896226068dda97fbb8a923', '2026-12-16 17:39:56', '2026-12-16 11:41:01');

-- --------------------------------------------------------

--
-- Table structure for table `roles`
--

CREATE TABLE `roles` (
  `id` int(10) UNSIGNED NOT NULL,
  `name` varchar(30) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `roles`
--

INSERT INTO `roles` (`id`, `name`) VALUES
(1, 'admin'),
(2, 'user');

-- --------------------------------------------------------

--
-- Table structure for table `tasks`
--

CREATE TABLE `tasks` (
  `id` int(10) UNSIGNED NOT NULL,
  `user_id` int(10) UNSIGNED NOT NULL,
  `title` varchar(100) NOT NULL,
  `description` text DEFAULT NULL,
  `status` enum('todo','in-progress','done') NOT NULL DEFAULT 'todo',
  `priority` enum('low','medium','high') NOT NULL DEFAULT 'medium',
  `due_date` date NOT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `tasks`
--

INSERT INTO `tasks` (`id`, `user_id`, `title`, `description`, `status`, `priority`, `due_date`, `created_at`, `updated_at`) VALUES
(2, 2, 'Complete Task Management System', 'Develop PHP REST APIs', 'in-progress', 'high', '2026-12-17', '2026-12-16 09:30:50', '2026-12-16 09:30:50'),
(3, 2, 'new Tak add by usama', 'Develop PHP REST APIs', 'in-progress', 'high', '2026-12-17', '2026-12-16 10:02:58', '2026-12-16 10:02:58'),
(4, 3, 'sahi test one more time', 'sahi add discription', 'done', 'high', '2026-12-17', '2026-12-16 11:21:31', '2026-12-16 11:25:19'),
(5, 5, 'need to complete bank softwear', 'jaldi jaldi kar bhai', 'in-progress', 'high', '2026-12-31', '2026-12-16 11:29:46', '2026-12-16 11:40:51');

-- --------------------------------------------------------

--
-- Table structure for table `users`
--

CREATE TABLE `users` (
  `id` int(10) UNSIGNED NOT NULL,
  `name` varchar(100) NOT NULL,
  `email` varchar(191) NOT NULL,
  `password` varchar(255) NOT NULL,
  `role_id` int(10) UNSIGNED NOT NULL DEFAULT 2,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `users`
--

INSERT INTO `users` (`id`, `name`, `email`, `password`, `role_id`, `created_at`, `updated_at`) VALUES
(2, 'Test User', 'user@example.com', '$2y$10$vuXdrpzkJ8v85omILEfLPOIDvEu0kEEg8k8En5aVgi/O5ZpOapcXa', 2, '2026-12-16 07:10:27', '2026-12-16 07:10:27'),
(3, 'UASAMA CHECK', 'usama@example.com', '$2y$10$bp/zyur9tjaiSCS/W9kwN.YZKvIE1KrtlJlpKJ92lIExYcq4R.9BW', 2, '2026-12-16 07:10:59', '2026-12-16 07:10:59'),
(4, 'Administrator', 'admin@example.com', '$2y$10$m.i9zOEEPcRNel5Vs7nsnur9TvZhwHaQCwanr8cDfmc.BhbPnpFli', 1, '2026-12-16 07:20:25', '2026-12-16 07:20:25'),
(5, 'sahil mahadik', 'sahil@gmail.com', '$2y$10$FIdBmptSA5xa6JFzt7EFHuYFKVrUV99IFoBQJySpp1YOfz4vWLGue', 2, '2026-12-16 11:28:09', '2026-12-16 11:28:09');

--
-- Indexes for dumped tables
--

--
-- Indexes for table `revoked_tokens`
--
ALTER TABLE `revoked_tokens`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `token_hash` (`token_hash`),
  ADD KEY `idx_expires_at` (`expires_at`);

--
-- Indexes for table `roles`
--
ALTER TABLE `roles`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `name` (`name`);

--
-- Indexes for table `tasks`
--
ALTER TABLE `tasks`
  ADD PRIMARY KEY (`id`),
  ADD KEY `idx_user_status` (`user_id`,`status`),
  ADD KEY `idx_status` (`status`),
  ADD KEY `idx_due_date` (`due_date`);

--
-- Indexes for table `users`
--
ALTER TABLE `users`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `email` (`email`),
  ADD KEY `role_id` (`role_id`);

--
-- AUTO_INCREMENT for dumped tables
--

--
-- AUTO_INCREMENT for table `revoked_tokens`
--
ALTER TABLE `revoked_tokens`
  MODIFY `id` int(10) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=10;

--
-- AUTO_INCREMENT for table `roles`
--
ALTER TABLE `roles`
  MODIFY `id` int(10) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=3;

--
-- AUTO_INCREMENT for table `tasks`
--
ALTER TABLE `tasks`
  MODIFY `id` int(10) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=6;

--
-- AUTO_INCREMENT for table `users`
--
ALTER TABLE `users`
  MODIFY `id` int(10) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=6;

--
-- Constraints for dumped tables
--

--
-- Constraints for table `tasks`
--
ALTER TABLE `tasks`
  ADD CONSTRAINT `tasks_ibfk_1` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`);

--
-- Constraints for table `users`
--
ALTER TABLE `users`
  ADD CONSTRAINT `users_ibfk_1` FOREIGN KEY (`role_id`) REFERENCES `roles` (`id`);
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
