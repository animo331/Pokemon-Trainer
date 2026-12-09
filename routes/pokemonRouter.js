const express = require('express');
const router = express.Router();

module.exports = function(dbClient, dbName, collName) {
     router.get("/", async (request, response) => {
        try {
            const database = dbClient.db(dbName);
            const collection = database.collection(collName);

            const myCollection = await collection.find({}).toArray();

            response.render("index", { pokemonList: myCollection });

            } catch (error) {
            console.error(error);
            response.status(500).send("Database error");
        }
    });

    router.get("/add", (request, response) => { 
        response.render("add");
    });

    router.get("/collection", async(request, response) => { 
        try{
            const database = dbClient.db(dbName);
            const collection = database.collection(collName);

            const myCollection = await collection.find({}).toArray();

            response.render("collection", {pokemonList:myCollection});
        }catch(e){
            console.error(e);
            response.status(500).send("Databse error");
        }
    });

    router.post("/processAdd", async (request, response) => { 
        const searchName = request.body.pokemonName.toLowerCase().trim();

        try {
            const apiResponse = await fetch(`https://pokeapi.co/api/v2/pokemon/${searchName}`);

            if (!apiResponse.ok) {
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

            const database = dbClient.db(dbName);
            const collection = database.collection(collName);
            await collection.insertOne(newPokemon);

            response.redirect("/");
            } catch (error) {
            console.error("API Error:", error);
            response.status(500).send("Server Error");
        }
    });

    router.post("/removePokemons", async (request, response) => {
        try{
            const database = dbClient.db(dbName);
            const collection = database.collection(collName);

            const filter = {};

            const result = await collection.deleteMany(filter);
            response.redirect("/collection");
        }catch (e){
            console.error(e);
            response.status(500).send("Error deleting all pokemons");
        }
    })

    return router;
};
