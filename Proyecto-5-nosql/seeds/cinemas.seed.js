const mongoose = require("mongoose");
const Cinema = require("../models/Cinema");
const Movie = require("../models/Movie");
const { connect } = require("../utils/db");

const cinemas = [
  {
    name: "Cine Aurora",
    city: "Valencia",
    movieTitles: ["The Matrix", "Interestelar"],
  },
  {
    name: "Cine Horizonte",
    city: "Madrid",
    movieTitles: ["Buscando a Nemo", "Buscando a Dory"],
  },
  {
    name: "Cine Estrella",
    city: "Barcelona",
    movieTitles: ["The Matrix Reloaded", "50 primeras citas"],
  },
];

const seedCinemas = async () => {
  try {
    await connect();

    for (const cinema of cinemas) {
      const movies = await Movie.find({
        title: { $in: cinema.movieTitles },
      });

      if (movies.length !== cinema.movieTitles.length) {
        throw new Error(
          `No se encontraron correctamente las películas de ${cinema.name}`,
        );
      }

      await Cinema.updateOne(
        {
          name: cinema.name,
          city: cinema.city,
        },
        {
          $set: {
            name: cinema.name,
            city: cinema.city,
            movies: movies.map((movie) => movie._id),
          },
        },
        {
          upsert: true,
          runValidators: true,
        },
      );
    }

    console.log("Semilla de cines cargada correctamente.");
    console.log("Total de cines:", await Cinema.countDocuments());
  } catch (error) {
    console.error("Error al cargar los cines:", error.message);
  } finally {
    await mongoose.disconnect();
    console.log("Conexión con MongoDB cerrada.");
  }
};

seedCinemas();
