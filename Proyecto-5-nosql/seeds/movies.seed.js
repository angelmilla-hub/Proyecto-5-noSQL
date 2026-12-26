const mongoose = require("mongoose");
const Movie = require("../models/Movie");
const { connect } = require("../utils/db");

const movies = [
  {
    title: "The Matrix",
    director: "Hermanas Wachowski",
    year: 1999,
    genre: "Acción",
  },
  {
    title: "The Matrix Reloaded",
    director: "Hermanas Wachowski",
    year: 2003,
    genre: "Acción",
  },
  {
    title: "Buscando a Nemo",
    director: "Andrew Stanton",
    year: 2003,
    genre: "Animación",
  },
  {
    title: "Buscando a Dory",
    director: "Andrew Stanton",
    year: 2016,
    genre: "Animación",
  },
  {
    title: "Interestelar",
    director: "Christopher Nolan",
    year: 2014,
    genre: "Ciencia ficción",
  },
  {
    title: "50 primeras citas",
    director: "Peter Segal",
    year: 2004,
    genre: "Comedia romántica",
  },
];

const seedMovies = async () => {
  try {
    await connect();

    // Insertamos las películas que todavía no existen.
    for (const movie of movies) {
      const exists = await Movie.findOne({ title: movie.title });

      if (!exists) {
        await Movie.create(movie);
      }
    }

    console.log("Semilla de películas cargada correctamente.");

    const total = await Movie.countDocuments();
    console.log("Total de películas:", total);
  } catch (error) {
    console.error("Error al cargar la semilla:", error.message);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
    console.log("Conexión con MongoDB cerrada.");
  }
};

seedMovies();
