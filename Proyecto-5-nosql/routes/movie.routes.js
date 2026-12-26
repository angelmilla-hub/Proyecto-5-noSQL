const express = require("express");
const mongoose = require("mongoose");
const Movie = require("../models/Movie");
const Cinema = require("../models/Cinema");

const router = express.Router();

// GET: obtener todas las películas
router.get("/", async (req, res, next) => {
  try {
    const movies = await Movie.find();
    return res.status(200).json(movies);
  } catch (error) {
    next(error);
  }
});

// GET: obtener una película por su ID
router.get("/id/:id", async (req, res, next) => {
  const { id } = req.params;

  try {
    if (!mongoose.isObjectIdOrHexString(id)) {
      return res.status(400).json({
        message: "El ID no es válido.",
      });
    }

    const movie = await Movie.findById(id);

    if (!movie) {
      return res.status(404).json({
        message: "Película no encontrada.",
      });
    }

    return res.status(200).json(movie);
  } catch (error) {
    next(error);
  }
});

// GET: obtener una película por su título
router.get("/title/:title", async (req, res, next) => {
  const { title } = req.params;

  try {
    const movie = await Movie.findOne({ title });

    if (!movie) {
      return res.status(404).json({
        message: "Película no encontrada.",
      });
    }

    return res.status(200).json(movie);
  } catch (error) {
    next(error);
  }
});

// GET: obtener películas por género
router.get("/genre/:genre", async (req, res, next) => {
  const { genre } = req.params;

  try {
    const movies = await Movie.find({ genre });
    return res.status(200).json(movies);
  } catch (error) {
    next(error);
  }
});

// GET: obtener películas estrenadas a partir de un año
router.get("/year/:year", async (req, res, next) => {
  const year = Number(req.params.year);

  try {
    if (!Number.isInteger(year) || year <= 0) {
      return res.status(400).json({
        message: "El año introducido no es válido.",
      });
    }

    const movies = await Movie.find({
      year: { $gte: year },
    });

    return res.status(200).json(movies);
  } catch (error) {
    next(error);
  }
});

// Validar los datos de una película
const validarPelicula = (datos) => {
  const { title, director, year, genre } = datos || {};

  return (
    typeof title === "string" &&
    title.trim() !== "" &&
    typeof director === "string" &&
    director.trim() !== "" &&
    Number.isInteger(year) &&
    year > 0 &&
    typeof genre === "string" &&
    genre.trim() !== ""
  );
};

// POST: crear una nueva película
router.post("/", async (req, res, next) => {
  try {
    if (!validarPelicula(req.body)) {
      return res.status(400).json({
        message: "Debes introducir un título, director, año y género válidos.",
      });
    }

    const { title, director, year, genre } = req.body;

    const newMovie = await Movie.create({
      title,
      director,
      year,
      genre,
    });

    return res.status(201).json(newMovie);
  } catch (error) {
    next(error);
  }
});

// PUT: modificar una película
router.put("/id/:id", async (req, res, next) => {
  const { id } = req.params;

  try {
    if (!mongoose.isObjectIdOrHexString(id)) {
      return res.status(400).json({
        message: "El ID no es válido.",
      });
    }

    if (!validarPelicula(req.body)) {
      return res.status(400).json({
        message: "Debes introducir un título, director, año y género válidos.",
      });
    }

    const { title, director, year, genre } = req.body;

    const updatedMovie = await Movie.findByIdAndUpdate(
      id,
      { title, director, year, genre },
      {
        returnDocument: "after",
        runValidators: true,
      },
    );

    if (!updatedMovie) {
      return res.status(404).json({
        message: "Película no encontrada.",
      });
    }

    return res.status(200).json(updatedMovie);
  } catch (error) {
    next(error);
  }
});

// Eliminar una película por su ID
router.delete("/id/:id", async (req, res, next) => {
  const { id } = req.params;

  try {
    if (!mongoose.isObjectIdOrHexString(id)) {
      return res.status(400).json({
        message: "El ID no es válido.",
      });
    }

    const deletedMovie = await Movie.findByIdAndDelete(id);

    if (!deletedMovie) {
      return res.status(404).json({
        message: "Película no encontrada.",
      });
    }

// Eliminar la referencia de la película en todos los cines
    await Cinema.updateMany(
      { movies: deletedMovie._id },
      { $pull: { movies: deletedMovie._id } },
    );

    return res.status(200).json({
      message: "Película eliminada correctamente.",
      movie: deletedMovie,
    });
  } catch (error) {
    next(error);
  }
});

module.exports = router;
