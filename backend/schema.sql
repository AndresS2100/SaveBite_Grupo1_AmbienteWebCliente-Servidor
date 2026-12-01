-- Tablas de SaveBite (tomadas del diagrama relacional del Avance 2)

CREATE TABLE IF NOT EXISTS usuarios (
    id          SERIAL PRIMARY KEY,
    nombre      VARCHAR(100) NOT NULL,
    email       VARCHAR(150) NOT NULL UNIQUE,
    rol         VARCHAR(20)  NOT NULL DEFAULT 'consumidor',
    created_at  TIMESTAMP    NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS categorias (
    id      SERIAL PRIMARY KEY,
    nombre  VARCHAR(60) NOT NULL UNIQUE
);

CREATE TABLE IF NOT EXISTS comercios (
    id          SERIAL PRIMARY KEY,
    nombre      VARCHAR(100) NOT NULL,
    direccion   VARCHAR(200),
    horario     VARCHAR(100),
    estado      VARCHAR(20) NOT NULL DEFAULT 'activo'
);

CREATE TABLE IF NOT EXISTS publicaciones (
    id                   SERIAL PRIMARY KEY,
    comercio_id          INT NOT NULL REFERENCES comercios(id),
    categoria_id         INT NOT NULL REFERENCES categorias(id),
    nombre               VARCHAR(100) NOT NULL,
    descripcion          VARCHAR(300),
    precio_original      NUMERIC(10,2) NOT NULL,
    precio_venta         NUMERIC(10,2) NOT NULL,
    cantidad_disponible  INT NOT NULL,
    fecha_publicacion    TIMESTAMP NOT NULL DEFAULT NOW(),
    estado               VARCHAR(20) NOT NULL DEFAULT 'activa'
);

CREATE TABLE IF NOT EXISTS pedidos (
    id              SERIAL PRIMARY KEY,
    consumidor_id   INT NOT NULL REFERENCES usuarios(id),
    comercio_id     INT NOT NULL REFERENCES comercios(id),
    total           NUMERIC(10,2) NOT NULL,
    codigo_retiro   VARCHAR(10) NOT NULL UNIQUE,
    estado          VARCHAR(20) NOT NULL DEFAULT 'pendiente',
    fecha_creacion  TIMESTAMP NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS detalles_pedido (
    id              SERIAL PRIMARY KEY,
    pedido_id       INT NOT NULL REFERENCES pedidos(id),
    publicacion_id  INT NOT NULL REFERENCES publicaciones(id),
    cantidad        INT NOT NULL,
    precio_compra   NUMERIC(10,2) NOT NULL
);

-- DATOS DE PRUEBA (solo se insertan si las tablas están vacías)

INSERT INTO categorias (nombre)
SELECT x FROM (VALUES ('Panadería'), ('Frutas y verduras'), ('Comidas preparadas')) AS v(x)
WHERE NOT EXISTS (SELECT 1 FROM categorias);

INSERT INTO comercios (nombre, direccion, horario)
SELECT n, d, h FROM (VALUES
    ('Musmanni', 'Heredia centro', '6:00 a 20:00'),
    ('Verdulería El Maná', 'San Pablo de Heredia', '7:00 a 18:00'),
    ('Restaurante McDonald''s', 'Heredia, Paseo de las Flores', '10:00 a 22:00')
) AS v(n, d, h)
WHERE NOT EXISTS (SELECT 1 FROM comercios);

INSERT INTO publicaciones (comercio_id, categoria_id, nombre, descripcion, precio_original, precio_venta, cantidad_disponible)
SELECT c, cat, n, d, po, pv, cant FROM (VALUES
    (1, 1, 'Repostería', 'Variedad de repostería del día.', 500.00, 400.00, 10),
    (2, 2, 'Verduras', 'Paquete de verduras frescas.', 300.00, 250.00, 5),
    (3, 3, 'Combo', 'Combo de hamburguesa preparado al cierre.', 1400.00, 950.00, 8)
) AS v(c, cat, n, d, po, pv, cant)
WHERE NOT EXISTS (SELECT 1 FROM publicaciones);
