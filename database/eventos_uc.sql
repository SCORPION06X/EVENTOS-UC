
-- ==========================================
-- PROYECTO: EVENTOS UC
-- Base de datos: Universidad Continental
-- ==========================================

CREATE DATABASE IF NOT EXISTS eventos_uc;

USE eventos_uc;

-- Tabla de eventos
CREATE TABLE IF NOT EXISTS eventos (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nombre VARCHAR(150) NOT NULL,
    descripcion TEXT,
    fecha DATE NOT NULL,
    lugar VARCHAR(150) NOT NULL,
    capacidad INT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Tabla de participantes
CREATE TABLE IF NOT EXISTS participantes (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nombres VARCHAR(100) NOT NULL,
    apellidos VARCHAR(100) NOT NULL,
    correo VARCHAR(150) NOT NULL UNIQUE,
    telefono VARCHAR(20),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Tabla de inscripciones
CREATE TABLE IF NOT EXISTS inscripciones (
    id INT AUTO_INCREMENT PRIMARY KEY,
    participante_id INT NOT NULL,
    evento_id INT NOT NULL,
    fecha_inscripcion TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT fk_participante
        FOREIGN KEY (participante_id)
        REFERENCES participantes(id),

    CONSTRAINT fk_evento
        FOREIGN KEY (evento_id)
        REFERENCES eventos(id),

    CONSTRAINT uq_inscripcion
        UNIQUE (participante_id, evento_id)
);
