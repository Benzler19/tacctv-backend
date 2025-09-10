const express = require('express');
const cors = require('cors');
require('dotenv').config();
const app = express();
const web = require('./route/web');
const { sequelize } = require('./models');
const sonoff = require('./responsitory/sonoff');

app.use(cors());
app.use(express.json())
app.use(web)
app.get('/', (req, res) => {
    return res.send('test');
})

app.listen({ port: process.env.HOST_PORT }, async () => {
    await sequelize.sync();
    console.log(`http://127.0.0.1:${process.env.HOST_PORT}`);
})