require("dotenv").config();
const express = require("express");
const cors = require("cors");
const { pool, prepararBaseDeDatos } = require("./db");

const app = express();
app.use(cors());
app.use(express.json());

const CONSULTA_OFERTAS = `
    SELECT p.id, p.nombre, p.descripcion, p.precio_original, p.precio_venta,
           p.cantidad_disponible, c.nombre AS comercio, c.direccion, c.horario,
           cat.id AS categoria_id, cat.nombre AS categoria
    FROM publicaciones p
    JOIN comercios c ON c.id = p.comercio_id
    JOIN categorias cat ON cat.id = p.categoria_id
    WHERE p.estado = 'activa'`;

app.get("/api/categorias", async (req, res) => {
    const resultado = await pool.query("SELECT id, nombre FROM categorias ORDER BY nombre");
    res.json(resultado.rows);
});

app.get("/api/ofertas", async (req, res) => {
    const categoria = Number(req.query.categoria);
    if (categoria) {
        const resultado = await pool.query(CONSULTA_OFERTAS + " AND cat.id = $1 ORDER BY p.id", [categoria]);
        return res.json(resultado.rows);
    }
    const resultado = await pool.query(CONSULTA_OFERTAS + " ORDER BY p.id");
    res.json(resultado.rows);
});

app.get("/api/ofertas/:id", async (req, res) => {
    const resultado = await pool.query(CONSULTA_OFERTAS + " AND p.id = $1", [Number(req.params.id) || 0]);
    if (resultado.rowCount === 0) {
        return res.status(404).json({ mensaje: "La oferta no existe" });
    }
    res.json(resultado.rows[0]);
});

app.post("/api/pedidos", async (req, res) => {
    const { nombre, correo, publicacion_id, cantidad } = req.body;
    const unidades = Number(cantidad);
    if (!nombre || !correo || !publicacion_id || !(unidades > 0)) {
        return res.status(400).json({ mensaje: "Complete nombre, correo y cantidad" });
    }

    const cliente = await pool.connect();
    try {
        await cliente.query("BEGIN");

        const oferta = await cliente.query(
            "SELECT id, comercio_id, precio_venta, cantidad_disponible FROM publicaciones WHERE id = $1 FOR UPDATE",
            [publicacion_id]
        );
        if (oferta.rowCount === 0) {
            await cliente.query("ROLLBACK");
            return res.status(404).json({ mensaje: "La oferta no existe" });
        }
        const producto = oferta.rows[0];
        if (producto.cantidad_disponible < unidades) {
            await cliente.query("ROLLBACK");
            return res.status(400).json({ mensaje: "No hay suficientes unidades disponibles" });
        }

        const usuario = await cliente.query(
            `INSERT INTO usuarios (nombre, email) VALUES ($1, $2)
             ON CONFLICT (email) DO UPDATE SET nombre = EXCLUDED.nombre
             RETURNING id`,
            [nombre, correo]
        );

        const total = Number(producto.precio_venta) * unidades;
        const codigo = "SB" + Math.floor(100000 + Math.random() * 900000);

        const pedido = await cliente.query(
            `INSERT INTO pedidos (consumidor_id, comercio_id, total, codigo_retiro)
             VALUES ($1, $2, $3, $4) RETURNING id`,
            [usuario.rows[0].id, producto.comercio_id, total, codigo]
        );
        await cliente.query(
            `INSERT INTO detalles_pedido (pedido_id, publicacion_id, cantidad, precio_compra)
             VALUES ($1, $2, $3, $4)`,
            [pedido.rows[0].id, producto.id, unidades, producto.precio_venta]
        );
        await cliente.query(
            "UPDATE publicaciones SET cantidad_disponible = cantidad_disponible - $1 WHERE id = $2",
            [unidades, producto.id]
        );

        await cliente.query("COMMIT");
        res.status(201).json({ pedido_id: pedido.rows[0].id, codigo_retiro: codigo, total });
    } catch (error) {
        await cliente.query("ROLLBACK");
        console.error(error);
        res.status(500).json({ mensaje: "No se pudo crear el pedido" });
    } finally {
        cliente.release();
    }
});

const PUERTO = Number(process.env.PORT) || 3000;

prepararBaseDeDatos()
    .then(() => {
        app.listen(PUERTO, () => console.log(`API de SaveBite en http://localhost:${PUERTO}`));
    })
    .catch((error) => {
        console.error("No se pudo conectar a PostgreSQL. Revise el archivo .env", error.message);
        process.exit(1);
    });
