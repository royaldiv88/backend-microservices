const dotenv = require('dotenv');
dotenv.config();
const express = require('express');
const userRoutes = require('./routes/user.routes');
const cookieParser = require('cookie-parser');
const app = express();
const connectDB = require('./db');
connectDB(); 
const RabbitMQ  = require('./service/rabbit');
RabbitMQ.connectRabbitMQ().catch(err => {
  console.error('RabbitMQ connect failed:', err);
});

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());


app.use('/', userRoutes);
module.exports = app;
