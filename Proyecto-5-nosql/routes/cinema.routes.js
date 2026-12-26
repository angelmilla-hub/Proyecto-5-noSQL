const express = require("express");
const Cinema = require("../models/Cinema");

const router = express.Router();

// Obtener todos los cines con sus películas
router.get("/", async (req, res, next) => {
  try {
    const cinemas = await Cinema.find().populate("movies");

    return res.status(200).json(cinemas);
  } catch (error) {
    next(error);
  }
});

module.exports = router;
