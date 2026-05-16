CREATE DATABASE IF NOT EXISTS `frontend_reservation` DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci;

USE `frontend_reservation`;

CREATE TABLE IF NOT EXISTS `t_users` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `first_name` varchar(255) NOT NULL,
  `last_name` varchar(255) NOT NULL,
  `username` varchar(255) NOT NULL,
  `email` varchar(255) NOT NULL,
  `password` varchar(255) NOT NULL,
  `role` varchar(50) NOT NULL,
  PRIMARY KEY (`id`)
);

CREATE TABLE IF NOT EXISTS `t_rooms` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `slug` varchar(120) NOT NULL,
  `name` varchar(255) NOT NULL,
  `room_number` varchar(50) DEFAULT NULL,
  `capacity` int(11) NOT NULL,
  PRIMARY KEY (`id`)
);

CREATE TABLE IF NOT EXISTS `t_reservations` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `reservation_uuid` varchar(80) NOT NULL,
  `user_id` int(11) NOT NULL,
  `room_id` int(11) NOT NULL,
  `client_email` varchar(255) NOT NULL,
  `arrival_date` date NOT NULL,
  `departure_date` date NOT NULL,
  `adults` int(11) NOT NULL DEFAULT 1,
  `children` int(11) NOT NULL DEFAULT 0,
  `nights` int(11) NOT NULL DEFAULT 1,
  `base_price` int(11) NOT NULL DEFAULT 0,
  `total_price` int(11) NOT NULL DEFAULT 0,
  `reservation_date` datetime NOT NULL,
  `status` varchar(50) NOT NULL,
  PRIMARY KEY (`id`),
  KEY `idx_t_reservations_user_id` (`user_id`),
  KEY `idx_t_reservations_room_id` (`room_id`),
  CONSTRAINT `fk_t_reservations_user`
    FOREIGN KEY (`user_id`) REFERENCES `t_users` (`id`),
  CONSTRAINT `fk_t_reservations_room`
    FOREIGN KEY (`room_id`) REFERENCES `t_rooms` (`id`)
);
