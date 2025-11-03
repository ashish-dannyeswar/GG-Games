const express = require('express');
const dotenv = require('dotenv');

dotenv.config(); //config env injection

const app = express();

app.use(express.json());

app.get('/', (req, res) => {
    res.send('API running!');
});

module.exports = app;