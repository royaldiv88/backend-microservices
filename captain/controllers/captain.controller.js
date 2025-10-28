const captainModel = require('../models/captain.model');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const BlacklistTokenModel = require('../models/blacklisttoken');
const { SubscribeToQueue } = require('../service/rabbit');


const pendingRequests = [];
module.exports.register= async (req, res) => {
    try {
        const { name, email, password } = req.body; 
        const existingCaptain = await captainModel.findOne({ email });
        if (existingCaptain) {
            return  res.status(400).json({ message: 'Captain already exists' });
        }

        const hadhedPassword = await bcrypt.hash(password, 10);
        const newCaptain = new captainModel({ name, email, password: hadhedPassword });

        await newCaptain.save();

        const token = jwt.sign({ userId: newCaptain._id }, 
            process.env.JWT_SECRET, { expiresIn: '1h' });

        res.cookie('token', token);

        res.send({ message: 'Captain registered successfully' });
}   catch (error) {
        res.status(500).json({ message: 'Server error' });
    }
};

module.exports.login = async (req, res) => {
    try {
        const { email, password } = req.body;
        const captain = await captainModel.findOne
        ({ email })
        .select('+password'); 
        if (!captain) {
            return res.status(400).json({ message: 'Invalid credentials' });
        }
        
        const isMatch = await bcrypt.compare(password, captain.password);
        if (!isMatch) {
            return res.status(400).json({ message: 'Invalid credentials' });
        }
        const token = jwt.sign({ captainId: captain._id }, 
            process.env.JWT_SECRET, { expiresIn: '1h' });
        res.cookie('token', token);

        res.json({ token,captain });
    } catch (error) {
        res.status(500).json({ message: 'Server error' });
    }
};

module.exports.logout = async (req, res) => {
    try {
        const token = req.cookies.token;    
        await BlacklistTokenModel.create({ token });
        res.clearCookie('token');
        res.json({ message: 'Logout successful' });
    }       
    catch (error) {
        res.status(500).json({ message: 'Server error' });
    }       
};


module.exports.profile = async (req, res) => {
    try {
        res.send(req.captain);
    } catch (error) {
        res.status(500).json({ message: 'Server error' });
    }
};

module.exports.updateAvailability = async (req, res) => {
    try {
        const captain = await captainModel.findById(req.captain._id);    
        captain.isAvalailable = !captain.isAvalailable;
        await captain.save();
        res.json({ message: 'Availability updated',captain });
    }   catch (error) {     
        res.status(500).json({ message: 'Server error' });
    }

};
module.exports.waitForNewRide = async (req, res) => {
    
    req.setTimeout(30000, () => {
        res.status(204).end(); 
    });

    
    pendingRequests.push(res);
};

async function initCaptainQueue() {
  await SubscribeToQueue('ride_created', (data) => {
    console.log(JSON.parse(data));
  });
  pendingRequests.forEach(res => {
        res.json(rideData);
    });
    pendingRequests.length = 0;
  console.log('Captain service subscribed to ride_created queue');
}

module.exports.initCaptainQueue = initCaptainQueue;