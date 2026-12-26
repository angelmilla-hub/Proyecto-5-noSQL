const express = require("express");
const { connect } = require("./utils/db");
const movieRoutes = require("./routes/movie.routes");
const cinemaRoutes = require("./routes/cinema.routes");

const PORT = 3000;
const server = express();

// Permite recibir datos en formato JSON
server.use(express.json());

// Ruta principal
server.get("/", (req, res) => {
  return res.status(200).json({
    message: "Bienvenido a la API de películas.",
  });
});

// Rutas de películas
server.use("/movies", movieRoutes);

// Rutas de cines
server.use("/cinemas", cinemaRoutes);

// Control de rutas inexistentes
server.use((req, res) => {
  return res.status(404).json({
    message: "Ruta no encontrada.",
  });
});

// Control de errores del servidor

// Control de errores del servidor
server.use((error, req, res, next) => {
  console.error(error.message);

  if (error.type === "entity.parse.failed") {
    return res.status(400).json({
      message: "El formato JSON no es válido.",
    });
  }

  if (error.name === "ValidationError") {
    return res.status(400).json({
      message: "Los datos introducidos no son válidos.",
    });
  }

  if (error.name === "CastError") {
    return res.status(400).json({
      message: "El tipo de dato introducido no es válido.",
    });
  }

  return res.status(500).json({
    message: "Error interno del servidor.",
  });
});

// Conectamos la base de datos antes de iniciar Express
const startServer = async () => {
  try {
    await connect();

    server.listen(PORT, "127.0.0.1", () => {
      console.log(`Servidor funcionando en http://127.0.0.1:${PORT}`);
    });
  } catch (error) {
    console.error("Error al iniciar el servidor:", error.message);
    process.exitCode = 1;
  }
};

startServer();
