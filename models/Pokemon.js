const mongoose = require('mongoose');

const pokemonSchema = new mongoose.Schema({
    pokemonName: String,
    baseExperience: Number,
    height: Number,
    weight: Number,
    abilities: [String]
});

module.exports = mongoose.model(
    "Pokemon",
    pokemonSchema,
    "trainerCollection"
);