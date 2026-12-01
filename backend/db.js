const fs = require("fs");
const path = require("path");
const { Client, Pool } = require("pg");

const config = {
    host: process.env.PGHOST || "localhost",
    port: Number(process.env.PGPORT) || 5432,
    user: process.env.PGUSER || "postgres",
    password: process.env.PGPASSWORD || "postgres",
};
const NOMBRE_BD = process.env.PGDATABASE || "savebite";

const pool = new Pool({ ...config, database: NOMBRE_BD });

// Crea la base de datos y las tablas si todavía no existen
async function prepararBaseDeDatos() {
    const admin = new Client({ ...config, database: "postgres" });
    await admin.connect();
    const existe = await admin.query("SELECT 1 FROM pg_database WHERE datname = $1", [NOMBRE_BD]);
    if (existe.rowCount === 0) {
        await admin.query(`CREATE DATABASE "${NOMBRE_BD}"`);
        console.log(`Base de datos ${NOMBRE_BD} creada`);
    }
    await admin.end();

    const script = fs.readFileSync(path.join(__dirname, "schema.sql"), "utf8");
    await pool.query(script);
}

module.exports = { pool, prepararBaseDeDatos };
