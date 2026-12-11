const express = require('express');
const router = express.Router();
const Pokemon = require('../models/Pokemon');

router.get("/", async (request, response) => {
    try {
        const myCollection = await Pokemon.find({});
        response.render("index", { pokemonList: myCollection });
    } catch (error) {
        console.error(error);
        response.status(500).send("Database error");
    }
});

router.get("/add", (request, response) => {
    response.render("add");
});

router.get("/collection", async (request, response) => {
    try {
        const myCollection = await Pokemon.find({});
        response.render("collection", { pokemonList: myCollection });
    } catch (error) {
        console.error(error);
        response.status(500).send("Database error");
    }
});

router.post("/processAdd", async (request, response) => {
    const searchName = (request.body.pokemonName || "")
        .toLowerCase().trim();

    try {
        const apiResponse = await fetch(
            `https://pokeapi.co/api/v2/pokemon/${encodeURIComponent(searchName)}`
        );

        if (!apiResponse.ok || !searchName) {
            return response.send(`<script>
                alert("This Pokemon does not exist. Please try again!");
                window.location.replace("/add");
            </script>`);
        }

        const apiData = await apiResponse.json();

        const newPokemon = {
            pokemonName: apiData.name,
            baseExperience: apiData.base_experience,
            height: apiData.height,
            weight: apiData.weight,
            abilities: apiData.abilities.map(item => item.ability.name)
        };

        await Pokemon.create(newPokemon);
        response.redirect("/");

    } catch (error) {
        console.error(error);
        response.status(500).send("Server Error");
    }
});

router.post("/removePokemons", async (request, response) => {
    try {
        await Pokemon.deleteMany({});
        response.redirect("/collection");
    } catch (error) {
        console.error(error);
        response.status(500).send("Error deleting all pokemons");
    }
});

module.exports = router;