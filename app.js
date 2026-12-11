const express = require('express');
const mongoose = require('mongoose');
const path = require('path');
const app = express();

require('dotenv').config();

const PORT = process.env.PORT || 3000;

app.set("view engine", "ejs");
app.set("views", path.resolve(__dirname, "views"));
app.use(express.urlencoded({ extended: false }));
app.use(express.static(path.join(__dirname, 'public')));

const pokemonRouter = require('./routes/pokemonRouter');
app.use('/', pokemonRouter);

mongoose.connect(process.env.MONGO_CONNECTION_STRING, {
    dbName: "PokemonDB"
})
.then(() => {
    console.log("Connected to MongoDB");

    app.listen(PORT, () => {
        console.log(`Server is running on port ${PORT}`);
    });
})
.catch(error => {
    console.error("MongoDB connection error:", error);
});