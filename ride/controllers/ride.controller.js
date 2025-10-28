const rideModel = require('../models/ride.model');
const { SubscribeToQueue,PublishToQueue } = require('../service/rabbit');

module.exports.createRide = async (req, res,next) => {
    try {
        const { pickup, destination } = req.body;
        const newRide = new rideModel({
            user: req.user._id,
            pickup,
            destination
        });

        
        await newRide.save();
        PublishToQueue('ride_created',JSON.stringify(newRide));
        res.send(newRide);
    }
    catch (error) {
        next(error);
    }       
}

