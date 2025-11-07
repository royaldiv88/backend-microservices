const { default: axios } = require('axios');
const jwt= require('jsonwebtoken');
const BASE_URL= process.env.BASE_URL ;
module.exports.userAuth= async (req, res, next) => {
    try {
        const token = req.cookies.token || req.header('Authorization').split(' ')[1];
        if(!token) {
            return res.status(401).json({ message: 'No token, authorization denied' });
        }   
        const decoded= jwt.verify(token, process.env.JWT_SECRET);

        
        const response = await axios.get(`${BASE_URL}/user/profile`, {
            headers: {
                'Authorization': `Bearer ${token}`
            }
        })

        const user = response.data;
        if(!user) {
            return res.status(401).json({ message: 'User not found, authorization denied' });
        }

        req.user = user;
        next();
        
    }
    catch (error) {
        res.status(401).json({ message: 'Token is not valid' });
        
    }  
}

module.exports.captainAuth= async (req, res, next) => {
    try {
        const token = req.cookies.token || req.header('Authorization').split(' ')[1];   
        if(!token) {
            return res.status(401).json({ message: 'No token, authorization denied' });
        }   
        const decoded= jwt.verify(token, process.env.JWT_SECRET);

        
        const response = await axios.get(`${BASE_URL}/captain/profile`, {
            headers: {
                'Authorization': `Bearer ${token}`
            }
        })      
        const captain = response.data;
        if(!captain) {
            return res.status(401).json({ message: 'Captain not found, authorization denied' });
        }
        req.captain = captain;
        next(); 
    }
    catch (error) {
        res.status(401).json({ message: 'Token is not valid' });    
    }
}