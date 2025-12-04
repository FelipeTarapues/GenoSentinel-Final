-- ============================================
-- Script de inicialización de Base de Datos
-- GenoSentinel - Breaze Labs
-- ============================================

-- Crear base de datos si no existe
CREATE DATABASE IF NOT EXISTS genosentinel
CHARACTER SET utf8mb4
COLLATE utf8mb4_unicode_ci;

USE genosentinel;

-- ============================================
-- TABLAS DEL MICROSERVICIO AUTENTICADOR (Spring Boot)
-- ============================================

-- Tabla de Usuarios
CREATE TABLE IF NOT EXISTS users (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    email VARCHAR(255) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    first_name VARCHAR(100),
    last_name VARCHAR(100),
    role VARCHAR(50) DEFAULT 'USER',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_email (email)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================
-- TABLAS DEL MICROSERVICIO CLÍNICA (NestJS)
-- ============================================

-- Tabla de Tipos de Tumor
CREATE TABLE IF NOT EXISTS tumor_types (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL UNIQUE,
    system_affected VARCHAR(255),
    description TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Tabla de Pacientes
CREATE TABLE IF NOT EXISTS patients (
    id VARCHAR(36) PRIMARY KEY,
    first_name VARCHAR(255) NOT NULL,
    last_name VARCHAR(255) NOT NULL,
    birth_date DATE NOT NULL,
    gender VARCHAR(10) NOT NULL,
    status VARCHAR(50) DEFAULT 'Activo',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_status (status),
    INDEX idx_gender (gender)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Tabla de Historias Clínicas
CREATE TABLE IF NOT EXISTS clinical_records (
    id VARCHAR(36) PRIMARY KEY,
    patient_id VARCHAR(36) NOT NULL,
    tumor_type_id INT NOT NULL,
    diagnosis_date DATE NOT NULL,
    stage VARCHAR(20),
    treatment_protocol TEXT,
    notes TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (patient_id) REFERENCES patients(id) ON DELETE CASCADE,
    FOREIGN KEY (tumor_type_id) REFERENCES tumor_types(id) ON DELETE RESTRICT,
    INDEX idx_patient (patient_id),
    INDEX idx_tumor_type (tumor_type_id),
    INDEX idx_diagnosis_date (diagnosis_date)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================
-- TABLAS DEL MICROSERVICIO GENÓMICA (Django)
-- ============================================

-- Tabla de Genes
CREATE TABLE IF NOT EXISTS genes (
    id INT AUTO_INCREMENT PRIMARY KEY,
    symbol VARCHAR(50) NOT NULL UNIQUE,
    full_name VARCHAR(500) NOT NULL,
    function_summary TEXT,
    chromosome VARCHAR(10),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    INDEX idx_symbol (symbol),
    INDEX idx_chromosome (chromosome)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Tabla de Variantes Genéticas
CREATE TABLE IF NOT EXISTS genetic_variants (
    id VARCHAR(36) PRIMARY KEY,
    gene_id INT NOT NULL,
    chromosome VARCHAR(10) NOT NULL,
    position BIGINT NOT NULL,
    reference_base VARCHAR(500) NOT NULL,
    alternate_base VARCHAR(500) NOT NULL,
    impact VARCHAR(100) NOT NULL,
    clinical_significance VARCHAR(100),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (gene_id) REFERENCES genes(id) ON DELETE CASCADE,
    INDEX idx_gene (gene_id),
    INDEX idx_chromosome_position (chromosome, position),
    INDEX idx_impact (impact)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Tabla de Reportes de Variantes de Pacientes
CREATE TABLE IF NOT EXISTS patient_variant_reports (
    id VARCHAR(36) PRIMARY KEY,
    patient_id VARCHAR(36) NOT NULL,
    variant_id VARCHAR(36) NOT NULL,
    detection_date DATE NOT NULL,
    allele_frequency DECIMAL(5, 4) NOT NULL,
    sample_type VARCHAR(100),
    notes TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (variant_id) REFERENCES genetic_variants(id) ON DELETE CASCADE,
    INDEX idx_patient (patient_id),
    INDEX idx_variant (variant_id),
    INDEX idx_detection_date (detection_date)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================
-- DATOS DE EJEMPLO (Opcional)
-- ============================================

-- Tipos de tumor de ejemplo
INSERT IGNORE INTO tumor_types (name, system_affected, description) VALUES
('Cáncer de Mama', 'Glándulas', 'Tumor maligno que se origina en el tejido mamario'),
('Cáncer de Pulmón', 'Sistema Respiratorio', 'Tumor maligno que se origina en los pulmones'),
('Melanoma', 'Piel', 'Cáncer que se origina en las células que dan color a la piel');

-- Genes de ejemplo
INSERT IGNORE INTO genes (symbol, full_name, function_summary, chromosome) VALUES
('BRCA1', 'BRCA1 DNA repair associated', 'Gen supresor de tumores involucrado en reparación de ADN', 'chr17'),
('TP53', 'Tumor protein p53', 'Gen supresor de tumores que regula la división celular', 'chr17'),
('EGFR', 'Epidermal growth factor receptor', 'Receptor tirosina quinasa involucrado en crecimiento celular', 'chr7');

-- Mensaje de confirmación
SELECT 'Base de datos GenoSentinel inicializada correctamente' AS mensaje;

