# SaveBite: cómo correrlo

SaveBite tiene dos partes:

- `backend/`: API con Node.js, Express y PostgreSQL (puerto 3000).
- `frontend/`: página con React y Vite (puerto 5173).

`index.html` y `estilos.css` en la raíz son la primera versión estática de la página.

## Lo que se necesita

1. [Node.js](https://nodejs.org) versión 18 o más nueva.
2. [PostgreSQL](https://www.postgresql.org/download/). Al instalarlo, anote la clave que le pone al usuario `postgres`.

## Pasos

1. En la carpeta `backend`, copie `.env.example` con el nombre `.env` y cambie `PGPASSWORD` por la clave de su PostgreSQL.
2. Abra una terminal y corra el backend:

   ```
   cd backend
   npm install
   npm start
   ```

   La primera vez crea sola la base de datos `savebite`, las tablas y los datos de ejemplo.
   Debe aparecer: `API de SaveBite en http://localhost:3000`.

3. Abra otra terminal y corra el frontend:

   ```
   cd frontend
   npm install
   npm run dev
   ```

4. Entre a http://localhost:5173

## Qué hace

- Muestra las ofertas guardadas en la base de datos.
- Filtra las ofertas por categoría.
- "Ver producto" muestra el detalle de la oferta (comercio, horario y categoría).
- Permite reservar: pide nombre, correo y cantidad, guarda el pedido, descuenta las unidades y entrega un código de retiro.

## API

| Método | Ruta | Para qué |
|---|---|---|
| GET | `/api/categorias` | Lista de categorías |
| GET | `/api/ofertas?categoria=ID` | Ofertas activas (el filtro es opcional) |
| GET | `/api/ofertas/:id` | Detalle de una oferta |
| POST | `/api/pedidos` | Crea una reserva: `{ nombre, correo, publicacion_id, cantidad }` |

## Si algo falla

- **"No se pudo conectar a PostgreSQL":** PostgreSQL no está encendido o la clave del `.env` no es la correcta.
- **La página dice que no se pudieron cargar las ofertas:** el backend no está corriendo.
