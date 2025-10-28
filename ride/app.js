const dotenv = require('dotenv');
dotenv.config();
const express = require('express');
const RabbitMQ  = require('./service/rabbit');
RabbitMQ.connectRabbitMQ().catch(err => {
  console.error('RabbitMQ connect failed:', err);
});
const rideRoutes = require('./routes/ride.routes');
const cookieParser = require('cookie-parser');
const app = express();
const connect = require('./db');
connect(); 




app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());


app.use('/', rideRoutes);
module.exports = app;
