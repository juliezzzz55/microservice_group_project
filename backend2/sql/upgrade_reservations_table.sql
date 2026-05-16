ALTER TABLE `t_reservations`
  ADD COLUMN IF NOT EXISTS `client_first_name` varchar(255) DEFAULT NULL AFTER `client_email`,
  ADD COLUMN IF NOT EXISTS `client_last_name` varchar(255) DEFAULT NULL AFTER `client_first_name`,
  ADD COLUMN IF NOT EXISTS `client_name` varchar(255) DEFAULT NULL AFTER `client_last_name`,
  ADD COLUMN IF NOT EXISTS `client_phone` varchar(50) DEFAULT NULL AFTER `client_name`,
  ADD COLUMN IF NOT EXISTS `room_number` varchar(50) DEFAULT NULL AFTER `room_name`,
  ADD COLUMN IF NOT EXISTS `room_type` varchar(120) DEFAULT NULL AFTER `room_number`,
  ADD COLUMN IF NOT EXISTS `capacity` int(11) NOT NULL DEFAULT 1 AFTER `room_type`,
  ADD COLUMN IF NOT EXISTS `guests` int(11) NOT NULL DEFAULT 1 AFTER `children`,
  ADD COLUMN IF NOT EXISTS `alternative_room_name` varchar(255) DEFAULT NULL AFTER `status`,
  ADD COLUMN IF NOT EXISTS `alternative_arrival` date DEFAULT NULL AFTER `alternative_room_name`,
  ADD COLUMN IF NOT EXISTS `alternative_departure` date DEFAULT NULL AFTER `alternative_arrival`,
  ADD COLUMN IF NOT EXISTS `refusal_reason` text DEFAULT NULL AFTER `alternative_departure`;
