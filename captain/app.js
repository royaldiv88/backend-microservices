const dotenv = require('dotenv');
dotenv.config();
const express = require('express');
const RabbitMQ  = require('./service/rabbit');
RabbitMQ.connectRabbitMQ().catch(err => {
  console.error('RabbitMQ connect failed:', err);
});
const captainRoutes = require('./routes/captain.routes');
const cookieParser = require('cookie-parser');
const app = express();
const connectDB = require('./db');
connectDB(); 


app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());


app.use('/', captainRoutes);
module.exports = app;
