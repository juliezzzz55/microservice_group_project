CREATE DATABASE IF NOT EXISTS `frontend_reservation` DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci;

USE `frontend_reservation`;

CREATE TABLE IF NOT EXISTS `t_users` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `external_id` varchar(80) DEFAULT NULL,
  `first_name` varchar(255) DEFAULT NULL,
  `last_name` varchar(255) DEFAULT NULL,
  `username` varchar(255) NOT NULL,
  `email` varchar(255) NOT NULL,
  `password` varchar(255) NOT NULL,
  `role` varchar(50) NOT NULL,
  `last_login` datetime DEFAULT NULL,
  PRIMARY KEY (`id`)
);

CREATE TABLE IF NOT EXISTS `t_reservations` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `reservation_uuid` varchar(80) NOT NULL,
  `user_external_id` varchar(80) NOT NULL,
  `client_email` varchar(255) NOT NULL,
  `client_first_name` varchar(255) DEFAULT NULL,
  `client_last_name` varchar(255) DEFAULT NULL,
  `client_name` varchar(255) DEFAULT NULL,
  `client_phone` varchar(50) DEFAULT NULL,
  `room_slug` varchar(120) NOT NULL,
  `room_name` varchar(255) NOT NULL,
  `room_number` varchar(50) DEFAULT NULL,
  `room_type` varchar(120) DEFAULT NULL,
  `capacity` int(11) NOT NULL DEFAULT 1,
  `arrival_date` date NOT NULL,
  `departure_date` date NOT NULL,
  `adults` int(11) NOT NULL DEFAULT 1,
  `children` int(11) NOT NULL DEFAULT 0,
  `guests` int(11) NOT NULL DEFAULT 1,
  `nights` int(11) NOT NULL DEFAULT 1,
  `base_price` int(11) NOT NULL DEFAULT 0,
  `total_price` int(11) NOT NULL DEFAULT 0,
  `reservation_date` datetime NOT NULL,
  `status` varchar(50) NOT NULL,
  `alternative_room_name` varchar(255) DEFAULT NULL,
  `alternative_arrival` date DEFAULT NULL,
  `alternative_departure` date DEFAULT NULL,
  `refusal_reason` text DEFAULT NULL,
  PRIMARY KEY (`id`)
);

CREATE TABLE IF NOT EXISTS `t_rooms` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `room_number` varchar(50) NOT NULL,
  `capacity` int(11) NOT NULL,
  PRIMARY KEY (`id`)
);

INSERT INTO t_users (external_id, first_name, last_name, username, email, password, role) VALUES
('user-123', 'reception', 'reception', 'receptionniste', 'concact@julemma.emf-informatique.ch', '$2b$10$MLFgExYFYKMZU3WyESx4KuiUFfd8b648OKP8wO9kQyUwb53kZEgdK', 'receptionniste');
