const jwt = require('jsonwebtoken');
const UserModel = require('../models/user.model');

module.exports.userAuth = async (req, res, next) => {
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
        const user = await UserModel.findById(decoded.userId);
        if (!user) {
            return res.status(401).json({ message: 'User not found, authorization denied' });
        }

        req.user = user;
        next();
    } catch (error) {
        res.status(401).json({ message: 'Token is not valid' });
    }       
};