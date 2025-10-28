const mongoose = require('mongoose');


function connect() {
    mongoose.connect(process.env.MONGO_URI).then(() => {
        console.log('Connected to MongoDB');
    }).catch((err) => {
        console.log('MongoDB connection error:', err);
    });
}

module.exports = connect;