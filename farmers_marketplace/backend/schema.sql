DROP DATABASE IF EXISTS farmers_marketplace;
CREATE DATABASE farmers_marketplace;
USE farmers_marketplace;

CREATE TABLE users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  username VARCHAR(50) UNIQUE NOT NULL,
  password VARCHAR(100) NOT NULL,
  role ENUM('farmer','buyer') NOT NULL
);

CREATE TABLE produce (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  quantity VARCHAR(50) NOT NULL,
  price DECIMAL(10,2) NOT NULL,
  farmer VARCHAR(50) NOT NULL,
  is_premium BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

INSERT INTO users (username, password, role) VALUES
('farmer1','farmerpass','farmer'),
('buyer1','buyerpass','buyer');

INSERT INTO produce (name, quantity, price, farmer, is_premium) VALUES
('Maize','20kg',25.00,'farmer1', FALSE),
('Potatoes','50kg',40.00,'farmer1', TRUE);
