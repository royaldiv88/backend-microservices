const  express  = require('express');
const middleware = require('../middleware/authmiddleware');
const router = express.Router();
const rideController = require('../controllers/ride.controller');


router.post('/create-ride',middleware.userAuth ,rideController.createRide);
router.put('/accept-ride',authMiddleware.captainAuth, rideController.acceptRide)
module.exports = router;