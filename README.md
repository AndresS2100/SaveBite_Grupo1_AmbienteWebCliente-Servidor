<div align="center">

# SaveBite

**Plataforma web para aprovechar los excedentes de alimentos del día**

Proyecto del curso SC-502 Ambiente Web Cliente/Servidor
Universidad Fidélitas, Costa Rica, 2026

![React](https://img.shields.io/badge/React-18-20232a?logo=react&logoColor=61dafb)
![Node.js](https://img.shields.io/badge/Node.js-18%2B-339933?logo=nodedotjs&logoColor=white)
![Express](https://img.shields.io/badge/Express-5-000000?logo=express&logoColor=white)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-16-4169E1?logo=postgresql&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-6-646CFF?logo=vite&logoColor=white)

</div>

---

## Acerca del proyecto

Cada día, panaderías, sodas, verdulerías y restaurantes terminan su jornada con alimentos en buen estado que no lograron vender y que terminan en la basura. SaveBite conecta a esos comercios con consumidores que buscan precios más bajos: el comercio publica sus excedentes con descuento, el consumidor los reserva y los retira en el local con un código.

El proyecto responde a la meta 12.3 de los Objetivos de Desarrollo Sostenible, que busca reducir a la mitad el desperdicio de alimentos para 2030.

<div align="center">
  <img src="docs/capturas/02_ofertas_desde_bd.png" alt="Ofertas del día cargadas desde la base de datos" width="720">
</div>

## Funcionalidades

La versión actual (Avance 3) incluye:

- Consulta de las ofertas activas guardadas en la base de datos, con el precio original, el precio SaveBite y las unidades disponibles.
- Filtro de ofertas por categoría.
- Detalle de cada oferta con la descripción, el comercio, su dirección y el horario de retiro.
- Reserva de unidades con nombre, correo y cantidad. El servidor valida el inventario dentro de una transacción, descuenta las unidades y entrega un código de retiro.
- Creación automática de la base de datos, las tablas y los datos de ejemplo la primera vez que arranca el servidor.
- Diseño adaptable a computadora y celular.

| Detalle y reserva | Reserva confirmada | Celular |
|:---:|:---:|:---:|
| <img src="docs/capturas/04_detalle.png" alt="Detalle de una oferta" width="300"> | <img src="docs/capturas/05_reserva_lista.png" alt="Reserva con código de retiro" width="300"> | <img src="docs/capturas/06_celular.png" alt="Vista en celular" width="150"> |

## Tecnologías

| Capa | Tecnología | Uso |
|---|---|---|
| Presentación | React 18 con Vite | Componentes de la interfaz y consumo de la API |
| Servidor | Node.js con Express 5 | API REST con las rutas de ofertas y pedidos |
| Datos | PostgreSQL 16 con `pg` | Almacenamiento de comercios, publicaciones y pedidos |
| Estilos | HTML5 y CSS3 | Diseño con CSS Grid y adaptación a pantallas pequeñas |

## Arquitectura

La aplicación sigue una arquitectura de tres capas. El navegador nunca accede a la base de datos: todas las consultas pasan por la API.

```mermaid
flowchart LR
    A[Navegador<br/>React + Vite] -- "HTTP / JSON" --> B[API REST<br/>Node.js + Express]
    B -- "SQL con parámetros" --> C[(PostgreSQL<br/>savebite)]
```

## Modelo de datos

La versión actual implementa seis de las diez tablas del diagrama relacional del proyecto: `usuarios`, `categorias`, `comercios`, `publicaciones`, `pedidos` y `detalles_pedido`. Las tablas de pagos, eventos de pago, reservas y notificaciones forman parte de los siguientes avances.

<details>
<summary>Ver el diagrama relacional completo</summary>
<br>
<img src="docs/diagrama_relacional.png" alt="Diagrama relacional de SaveBite" width="720">
</details>

## Estructura del repositorio

```
SaveBite/
├── backend/
│   ├── server.js        Rutas de la API
│   ├── db.js            Conexión y creación automática de la base de datos
│   ├── schema.sql       Tablas y datos de ejemplo
│   └── .env.example     Plantilla de la configuración de PostgreSQL
├── frontend/
│   ├── index.html
│   ├── vite.config.js   Redirige /api al backend
│   └── src/
│       ├── App.jsx            Página principal
│       ├── Ofertas.jsx        Tarjetas de ofertas
│       ├── DetalleOferta.jsx  Detalle y formulario de reserva
│       ├── Contacto.jsx       Formulario de contacto
│       └── estilos.css
├── docs/                Capturas y diagrama
├── index.html           Primera versión estática de la página
└── estilos.css
```

## Instalación y ejecución

### Requisitos

- [Node.js](https://nodejs.org) 18 o superior
- [PostgreSQL](https://www.postgresql.org/download/) 14 o superior. Al instalarlo, anote la clave del usuario `postgres`.

### 1. Clonar el repositorio

```bash
git clone https://github.com/AndresS2100/SaveBite_Grupo1_AmbienteWebCliente-Servidor.git
cd SaveBite_Grupo1_AmbienteWebCliente-Servidor
```

### 2. Configurar la conexión

En la carpeta `backend`, copie `.env.example` con el nombre `.env` y cambie `PGPASSWORD` por la clave de su PostgreSQL:

```
PGHOST=localhost
PGPORT=5432
PGUSER=postgres
PGPASSWORD=su_clave
PGDATABASE=savebite
PORT=3000
```

### 3. Iniciar el backend

```bash
cd backend
npm install
npm start
```

La primera vez crea la base de datos `savebite`, las tablas y los datos de ejemplo. Debe aparecer el mensaje `API de SaveBite en http://localhost:3000`.

### 4. Iniciar el frontend

En otra terminal:

```bash
cd frontend
npm install
npm run dev
```

Abra http://localhost:5173 en el navegador.

## API

| Método | Ruta | Descripción |
|---|---|---|
| `GET` | `/api/categorias` | Lista de categorías |
| `GET` | `/api/ofertas` | Ofertas activas. Acepta `?categoria=ID` para filtrar |
| `GET` | `/api/ofertas/:id` | Detalle de una oferta. Responde `404` si no existe |
| `POST` | `/api/pedidos` | Crea una reserva y devuelve el código de retiro |

Ejemplo de reserva:

```http
POST /api/pedidos
Content-Type: application/json

{ "nombre": "Ana Mora", "correo": "ana@correo.com", "publicacion_id": 3, "cantidad": 2 }
```

```json
{ "pedido_id": 1, "codigo_retiro": "SB321962", "total": 1900 }
```

## Avance frente a los requerimientos

| Requerimiento | Estado |
|---|---|
| RF04 Inventario y vencimiento | Parcial: la reserva descuenta unidades y evita vender más de las disponibles |
| RF05 Consulta y filtros | Parcial: filtro por categoría; falta la búsqueda por nombre, precio y zona |
| RF07 Detalle del producto | Completo, salvo la fotografía del producto |
| RF08 Creación del pedido | Parcial: reserva de un producto por pedido |
| RF01 a RF03, RF06, RF09 a RF15 | Pendientes: autenticación, panel del comercio, pagos y mapa |

### Próximos pasos

- Registro e inicio de sesión con roles de consumidor, comercio y administrador.
- Panel del comercio para publicar ofertas y atender pedidos.
- Búsqueda por nombre y filtros por precio y zona.
- Mapa de ofertas con Leaflet y pasarela de pago en modo de pruebas.
- Migración a TypeScript y pruebas automatizadas.

## Problemas comunes

| Mensaje | Causa y solución |
|---|---|
| `No se pudo conectar a PostgreSQL` | PostgreSQL no está encendido o la clave del archivo `.env` no es la correcta. |
| La página indica que no se pudieron cargar las ofertas | El backend no está corriendo. Inícielo con `npm start` en la carpeta `backend`. |
| `Port 5173 is in use` | Otra instancia de Vite está abierta. Ciérrela o use la dirección que muestra la terminal. |

## Equipo

Grupo 1, SC-502 Ambiente Web Cliente/Servidor

- Henry Gerardo Izaba Díaz
- Andrés Segura Gracias
- Brandon Soto Salas
- Fauricio Fonseca Batista

---

<div align="center">
Universidad Fidélitas, 2026. Proyecto académico.
</div>
