const moongoose = require('mongoose');
const captainSchema = new moongoose.Schema({
    name: {
        type: String,  
        required: true
    },
    email: {        
        type: String,
        required: true,
        unique: true
    },
    password: {
        type: String,
        required: true,
        select: false
    },
    isAvalailable: {
        type: Boolean,
        default: false
    }
});


module.exports = moongoose.model('captain', captainSchema);