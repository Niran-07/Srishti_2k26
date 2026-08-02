-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Host: localhost
-- Generation Time: Aug 26, 2025 at 07:39 PM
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
-- Database: `s25`
--

-- --------------------------------------------------------

--
-- Table structure for table `admins`
--

CREATE TABLE `admins` (
  `user` varchar(50) NOT NULL,
  `password` varchar(250) NOT NULL,
  `designation` varchar(25) NOT NULL
) ENGINE=MyISAM DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `admins`
--

INSERT INTO `admins` (`user`, `password`, `designation`) VALUES

('Gannadheesh Raj', '$2y$10$2fptMiX1WAvVcUtq2tn4a.4ERdkIkEyv2pkuVN/6lDoEV8/11Yz1.', 'admin');

/*
CREATE TABLE `admins` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `username` varchar(50) NOT NULL,
  `password` varchar(255) NOT NULL,
  `designation` varchar(50) NOT NULL COMMENT 'e.g., admin, registration',
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  PRIMARY KEY (`id`),
  UNIQUE KEY `username` (`username`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Insert a default admin user.
-- The password is 'admin123'. You should change this immediately.
--
INSERT INTO `admins` (`username`, `password`, `designation`) VALUES
('admin', '$2y$10$Ifg.K4sH0j4m.yKOEwA53u7a7xM/1bB/C9GHlZfkxM/573oQyW0gG', 'admin');*/
-- --------------------------------------------------------

--
-- Table structure for table `eusers`
--

CREATE TABLE `eusers` (
  `id` int(11) NOT NULL,
  `name` varchar(50) NOT NULL,
  `email` varchar(100) NOT NULL,
  `password` varchar(250) NOT NULL,
  `mobile` varchar(10) NOT NULL,
  `depart` varchar(50) NOT NULL,
  `cgname` varchar(50) NOT NULL,
  `accomodation` varchar(3) NOT NULL,
  `Gender` varchar(7) NOT NULL
) ENGINE=MyISAM DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `eusers`
--

INSERT INTO `eusers` (`id`, `name`, `email`, `password`, `mobile`, `depart`, `cgname`, `accomodation`, `Gender`) VALUES
(1, 'Gr', 'w@gmail.com', '$2y$12$cKiMx1USyhhYKk7h2iXGauO2YtKLzjHmsKtugTREuOy1r7qcAmgC.', '7987987987', 'EEE SW', 'PSG College of Technology', 'Yes', ''),
(2, 'Gannadheesh', 'g@gmaul.com', '$2y$12$2eOV7IAoxiTYaMcKTGzKxeTME8ICXbOhUeYVA9UUeGPm3nwww6oUW', '9878978978', 'EEE SW', 'PSG College of Technology', 'No', '');

-- --------------------------------------------------------

--
-- Table structure for table `events`
--

CREATE TABLE `events` (
  `id` int(11) NOT NULL,
  `email` varchar(100) NOT NULL,
  `event_name` text NOT NULL
) ENGINE=MyISAM DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `events`
--

INSERT INTO `events` (`id`, `email`, `event_name`) VALUES
(1, '5@gmail.com', 'TRACE N’ TANGLE');

-- --------------------------------------------------------

--
-- Table structure for table `flagship`
--

CREATE TABLE `flagship` (
  `id` int(11) NOT NULL,
  `email` varchar(100) NOT NULL,
  `flagname` text NOT NULL
) ENGINE=MyISAM DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `flagship`
--

INSERT INTO `flagship` (`id`, `email`, `flagname`) VALUES
(324, '5@gmail.com', 'TechXpo');

-- --------------------------------------------------------

--
-- Table structure for table `gusers`
--

CREATE TABLE `gusers` (
  `id` int(11) NOT NULL,
  `google_id` varchar(50) NOT NULL,
  `name` varchar(50) NOT NULL,
  `email` varchar(100) NOT NULL,
  `profile_image` varchar(100) NOT NULL,
  `mobile` varchar(10) NOT NULL,
  `depart` varchar(50) NOT NULL,
  `cgname` varchar(50) NOT NULL,
  `accomodation` varchar(3) NOT NULL
) ENGINE=MyISAM DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Table structure for table `members`
--

CREATE TABLE `members` (
  `id` int(11) NOT NULL,
  `name` varchar(255) NOT NULL,
  `email` varchar(100) NOT NULL,
  `mobile` varchar(10) NOT NULL,
  `depart` varchar(50) NOT NULL,
  `cgname` varchar(500) NOT NULL,
  `events` varchar(500) NOT NULL,
  `workshops` varchar(500) NOT NULL,
  `paperpres` varchar(500) NOT NULL,
  `flagship` varchar(500) NOT NULL,
  `genfee` varchar(10) NOT NULL,
  `gender` varchar(10) NOT NULL,
  `accomodation` varchar(255) NOT NULL
) ENGINE=MyISAM DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `members`
--

INSERT INTO `members` (`id`, `name`, `email`, `mobile`, `depart`, `cgname`, `events`, `workshops`, `paperpres`, `flagship`, `genfee`, `gender`, `accomodation`) VALUES
(1, 'Gr', 'w@gmail.com', '7987987987', 'EEE SW', 'PSG College of Technology', '', '', '', '', '', '', 'Yes');

-- --------------------------------------------------------

--
-- Table structure for table `paperpres`
--

CREATE TABLE `paperpres` (
  `id` int(11) NOT NULL,
  `email` varchar(100) NOT NULL,
  `papers` text NOT NULL
) ENGINE=MyISAM DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `paperpres`
--

INSERT INTO `paperpres` (`id`, `email`, `papers`) VALUES
(563, '5@gmail.com', 'ROBOZONE');

-- --------------------------------------------------------

--
-- Table structure for table `payment`
--

CREATE TABLE `payment` (
  `id` int(11) NOT NULL,
  `name` varchar(50) NOT NULL,
  `amount` int(11) NOT NULL,
  `transaction_id` varchar(50) NOT NULL,
  `payment_status` varchar(50) NOT NULL,
  `added_on` datetime NOT NULL
) ENGINE=MyISAM DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `payment`
--

INSERT INTO `payment` (`id`, `name`, `amount`, `transaction_id`, `payment_status`, `added_on`) VALUES
(3, 'user 3', 250, 'SRISHTI_GEN_3e4757c', 'Created', '2025-08-19 21:41:08');

-- --------------------------------------------------------

--
-- Table structure for table `pwdrequest`
--

CREATE TABLE `pwdrequest` (
  `id` int(11) NOT NULL,
  `email` varchar(50) NOT NULL,
  `submitted_on` datetime NOT NULL DEFAULT current_timestamp()
) ENGINE=MyISAM DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Table structure for table `pwdreset`
--

CREATE TABLE `pwdreset` (
  `id` int(11) NOT NULL,
  `pwdResetEmail` varchar(255) NOT NULL,
  `pwdResetSelector` varchar(255) NOT NULL,
  `pwdResetToken` varchar(255) NOT NULL,
  `pwdResetExpires` varchar(255) NOT NULL
) ENGINE=MyISAM DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Table structure for table `workshops`
--

CREATE TABLE `workshops` (
  `id` int(11) NOT NULL,
  `email` varchar(100) NOT NULL,
  `workshop` varchar(50) NOT NULL,
  `fees` varchar(255) DEFAULT NULL
) ENGINE=MyISAM DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `workshops`
--

INSERT INTO `workshops` (`id`, `email`, `workshop`, `fees`) VALUES
(1424, '5@gmail.com', 'AIGENERATIVE', '');

--
-- Indexes for dumped tables
--

--
-- Indexes for table `admins`
--
ALTER TABLE `admins`
  ADD PRIMARY KEY (`user`);

--
-- Indexes for table `eusers`
--
ALTER TABLE `eusers`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `events`
--
ALTER TABLE `events`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `flagship`
--
ALTER TABLE `flagship`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `gusers`
--
ALTER TABLE `gusers`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `members`
--
ALTER TABLE `members`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `paperpres`
--
ALTER TABLE `paperpres`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `pwdreset`
--
ALTER TABLE `pwdreset`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `workshops`
--
ALTER TABLE `workshops`
  ADD PRIMARY KEY (`id`);

--
-- AUTO_INCREMENT for dumped tables
--

--
-- AUTO_INCREMENT for table `eusers`
--
ALTER TABLE `eusers`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=16;

--
-- AUTO_INCREMENT for table `events`
--
ALTER TABLE `events`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=4;

--
-- AUTO_INCREMENT for table `flagship`
--
ALTER TABLE `flagship`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=325;

--
-- AUTO_INCREMENT for table `gusers`
--
ALTER TABLE `gusers`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `members`
--
ALTER TABLE `members`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=16;

--
-- AUTO_INCREMENT for table `paperpres`
--
ALTER TABLE `paperpres`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=564;

--
-- AUTO_INCREMENT for table `pwdreset`
--
ALTER TABLE `pwdreset`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=1440;

--
-- AUTO_INCREMENT for table `workshops`
--
ALTER TABLE `workshops`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=1433;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
