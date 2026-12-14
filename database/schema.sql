-- GlowBook database schema (MySQL 8+ / MariaDB 10.5+)
CREATE DATABASE IF NOT EXISTS glowbook
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE glowbook;

CREATE TABLE IF NOT EXISTS services (
  id          INT UNSIGNED  NOT NULL AUTO_INCREMENT,
  name        VARCHAR(100)  NOT NULL,
  description TEXT          NOT NULL,
  price       DECIMAL(10,2) NOT NULL,
  duration    INT UNSIGNED  NOT NULL COMMENT 'Minutes',
  created_at  TIMESTAMP     NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  CONSTRAINT chk_services_price CHECK (price >= 0),
  CONSTRAINT chk_services_duration CHECK (duration > 0)
);

CREATE TABLE IF NOT EXISTS bookings (
  id           INT UNSIGNED NOT NULL AUTO_INCREMENT,
  client_name  VARCHAR(100) NOT NULL,
  client_email VARCHAR(150) NOT NULL,
  service_id   INT UNSIGNED NOT NULL,
  booking_date DATE         NOT NULL,
  booking_time TIME         NOT NULL,
  status       VARCHAR(20)  NOT NULL DEFAULT 'pending',
  created_at   TIMESTAMP    NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  KEY idx_bookings_schedule (booking_date, booking_time),
  CONSTRAINT fk_bookings_service
    FOREIGN KEY (service_id) REFERENCES services (id)
    ON DELETE RESTRICT ON UPDATE CASCADE
);
