const express = require('express');
const app = express();
const path = require('path');
const { MongoClient, ServerApiVersion } = require("mongodb");

require('dotenv').config();

const PORT = process.env.PORT || 3000; 

app.set("view engine", "ejs");
app.set("views", path.resolve(__dirname, "views"));
app.use(express.urlencoded({extended:false}));
app.use(express.static(path.join(__dirname, 'public')));

const uri = process.env.MONGO_CONNECTION_STRING;
const client = new MongoClient(uri, { serverApi: ServerApiVersion.v1 });
const databaseName = "PokemonDB";
const collectionName = "trainerCollection";

const pokemonRouter = require('./routes/pokemonRouter')(client, databaseName, collectionName);
app.use('/', pokemonRouter);

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});