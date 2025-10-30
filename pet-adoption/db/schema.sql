Drop DATABASE if EXISTS adoption_db;
Create DATABASE IF NOT EXISTS adoption_db;
USE adoption_db;

-- user table for shelters and adopters
Create Table users (
    user_id INT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(50) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    email VARCHAR(100),
    phone VARCHAR(20),
    role ENUM('shelter', 'adopter') NOT NULL,
    created_at DATETIME DEFAULT current_timestamp
);

-- pets table for all adoptable pets
create table pets(
    pet_id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) not null,
    species_breed VARCHAR(100) not null,
    photo_url VARCHAR(255),
    age INT,
    size ENUM('Small', 'Medium','Large'),
    temperament VARCHAR(255),
    description text,
    status ENUM('Active','Adopted') default 'Active',
    created_at DATE DEFAULT Null,
    shelter_id INT,
    Foreign Key (shelter_id) references users(user_id)
);

-- table for applications
Create Table applications(
    application_id INT AUTO_INCREMENT PRIMARY KEY,
    pet_id INT not null,
    adopter_id INT Not Null,
    home_setup Text,
    prior_pets TEXT,
    status ENUM('Submitted','Under review','Approved','Declined') default 'Submitted',
    created_at DateTime Default Current_Timestamp,
    Foreign Key (pet_id) references pets(pet_id),
    Foreign Key (adopter_id) references users(user_id)
);