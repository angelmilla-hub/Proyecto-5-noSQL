# Proyecto 5: noSQL - API REST de películas y cines

## Descripción

API REST desarrollada con Node.js, Express y MongoDB utilizando
Mongoose para gestionar una base de datos de películas y cines.

El proyecto implementa un CRUD completo de películas, consultas
personalizadas, control de errores y relaciones entre colecciones.

## Tecnologías utilizadas

- JavaScript
- Node.js
- Express.js
- MongoDB
- Mongoose
- MongoDB Compass
- Postman
- Git y GitHub

## Funcionalidades

- Obtener todas las películas.
- Buscar películas por ID, título, género y año.
- Crear nuevas películas.
- Modificar películas existentes.
- Eliminar películas.
- Validar los datos recibidos y controlar errores.
- Consultar cines y sus películas relacionadas.
- Eliminar automáticamente las referencias de las películas borradas.

## Instalación y ejecución

Es necesario tener Node.js y MongoDB instalados y el servicio
de MongoDB en funcionamiento.

Instalar las dependencias:

```bash
npm install
```

Cargar la semilla de películas:

```bash
node seeds/movies.seed.js
```

Cargar la semilla de cines:

```bash
node seeds/cinemas.seed.js
```

Iniciar el servidor:

```bash
node index.js
```

El servidor estará disponible en:

http://127.0.0.1:3000

## Endpoints

| Método | Ruta | Descripción |
|--------|------|-------------|
| GET | /movies | Obtener todas las películas |
| GET | /movies/id/:id | Buscar por ID |
| GET | /movies/title/:title | Buscar por título |
| GET | /movies/genre/:genre | Buscar por género |
| GET | /movies/year/:year | Buscar desde un año determinado |
| POST | /movies | Crear una película |
| PUT | /movies/id/:id | Modificar una película |
| DELETE | /movies/id/:id | Eliminar una película |
| GET | /cinemas | Obtener los cines y sus películas |

## Base de datos

La base de datos se ejecuta en local y contiene dos colecciones:

- movies: información de las películas.
- cinemas: información de los cines y referencias a las películas.

La relación entre ambas colecciones se realiza mediante ObjectId
y el método populate() de Mongoose.

## Control de errores

- 200 OK: petición realizada correctamente.
- 201 Created: película creada correctamente.
- 400 Bad Request: datos o identificadores no válidos.
- 404 Not Found: recurso o ruta inexistente.
- 500 Internal Server Error: error interno del servidor.

## Pruebas

Los endpoints han sido comprobados mediante Postman.

Las capturas de las pruebas se encuentran en la carpeta `pruebas`.

## Autor

Ángel Milla Navarro

Proyecto 5: noSQL - Máster.
