CREATE DATABASE IF NOT EXISTS trello_gestion_db;
USE trello_gestion_db;

CREATE TABLE IF NOT EXISTS users (
                                     id BIGINT AUTO_INCREMENT PRIMARY KEY,
                                     nom VARCHAR(100) NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    telephone VARCHAR(20),
    poste VARCHAR(100),
    bio TEXT,
    avatar VARCHAR(500),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
    );

-- Données de test
INSERT INTO users (nom, email, password, telephone, poste, bio, avatar) VALUES
    ('Jean Dupont', 'jean.dupont@example.com', '$2a$10$dummyHashedPassword', '+33 6 12 34 56 78',
     'Chef de Projet', 'Développeur Full Stack passionné',
     'https://ui-avatars.com/api/?name=Jean+Dupont&size=200&background=0D8ABC&color=fff');
*/