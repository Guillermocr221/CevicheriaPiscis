-- Base de datos de ejemplo para ejecutar el proyecto en local.
-- Los precios y las descripciones son referenciales.

CREATE DATABASE IF NOT EXISTS piscis CHARACTER SET utf8mb4;
USE piscis;
SET NAMES utf8mb4;

-- CATEGORIA: 1 Entradas, 2 Kids, 3 Perú, 4 Autor,
--            6 Bar, 7 Infusiones, 8 Refrescantes, 9 Cervezas
-- LINKIMAGEN: opcional. Si el plato tiene foto en public/build/img se usa esa.
CREATE TABLE IF NOT EXISTS PRODUCTO (
    ID          INT AUTO_INCREMENT PRIMARY KEY,
    NOMBRE      VARCHAR(100)  NOT NULL,
    DESCRIPCION VARCHAR(255)  NOT NULL DEFAULT '',
    PRECIO      DECIMAL(6, 2) NOT NULL,
    CATEGORIA   INT           NOT NULL,
    LINKIMAGEN  VARCHAR(255)  NULL
);

INSERT INTO PRODUCTO (NOMBRE, DESCRIPCION, PRECIO, CATEGORIA) VALUES
('Leche de Tigre Power', 'Concentrado jugoso de un buen cebiche mixto.', 22, 1),
('Leche de Tigre Crocante', 'Cebiche jugoso acompañado con chicharrón de pota.', 24, 1),
('Leche de Pantera', 'Leche de tigre con conchas negras.', 26, 1),
('Causa Acebichada', 'Causa de papa amarilla coronada con cebiche.', 25, 1),
('Conchitas a la Parmesana', 'Conchas de abanico gratinadas con queso parmesano.', 30, 1),
('Pulpo al Olivo', 'Láminas de pulpo en crema de aceituna.', 32, 1),
('Chicharrón de pollo', 'Trozos de pollo crocante con papas fritas.', 22, 2),
('Chicharrón de pescado', 'Trozos de pescado crocante con papas fritas.', 26, 2),
('Cebiche sin Ají', 'Cebiche de pescado suave, sin picante.', 28, 2),
('Cebiche Clásico', 'Pescado fresco en limón, con cebolla, camote y choclo.', 32, 3),
('Cebiche Mixto', 'Pescado y mariscos en leche de tigre.', 36, 3),
('Cebiche de Conchas Negras', 'Conchas negras con limón y cebolla.', 40, 3),
('Tiradito Clásico', 'Láminas de pescado en leche de tigre.', 32, 3),
('Tiradito a Dos Ajíes', 'Láminas de pescado con cremas de ají amarillo y rocoto.', 34, 3),
('El Cebiche de Javier', 'Cebiche especial de la casa.', 42, 4),
('Cebiche Guerrero', 'Cebiche de pescado y mariscos con conchas negras.', 45, 4),
('Cebiche Hawaiano', 'Cebiche con un toque de fruta.', 38, 4),
('Festival de Causas', 'Degustación de causas de la casa.', 40, 4),
('Pisco Sour', 'Pisco, limón, jarabe y clara de huevo.', 17, 6),
('Manzanilla', 'Infusión caliente.', 6, 7),
('Maracuyá', 'Jarra de refresco de maracuyá.', 18, 8),
('Pilsen 350ml', 'Cerveza helada.', 12, 9);
