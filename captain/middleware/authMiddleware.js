const jwt = require('jsonwebtoken');
const captainModel = require('../models/captain.model');

module.exports.captainAuth = async (req, res, next) => {
    try {
        const token = req.cookies.token || req.header('Authorization').split(' ')[1];

        const isblacklisted = await require('../models/blacklisttoken').findOne({ token });
        if (isblacklisted) {
            return res.status(401).json({ message: 'Token is blacklisted, authorization denied' });
        }
        if (!token) {
            return res.status(401).json({ message: 'No token, authorization denied' });
        }

        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        const captain = await captainModel.findById(decoded.captainId);
        if (!captain) {
            return res.status(401).json({ message: 'Captain not found, authorization denied' });
        }

        req.captain = captain;
        next();
    } catch (error) {
        res.status(401).json({ message: 'Token is not valid' });
    }       
};