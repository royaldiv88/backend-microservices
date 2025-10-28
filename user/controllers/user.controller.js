const UserModel = require('../models/user.model');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const BlacklistTokenModel = require('../models/blacklisttoken');


module.exports.register= async (req, res) => {
    try {
        const { name, email, password } = req.body; 
        const existingUser = await UserModel.findOne({ email });
        if (existingUser) {
            return  res.status(400).json({ message: 'User already exists' });
        }

        const hadhedPassword = await bcrypt.hash(password, 10);
        const newUser = new UserModel({ name, email, password: hadhedPassword });

        await newUser.save();

        const token = jwt.sign({ userId: newUser._id }, 
            process.env.JWT_SECRET, { expiresIn: '1h' });

        res.cookie('token', token);

        res.send({ message: 'User registered successfully' });
}   catch (error) {
        res.status(500).json({ message: 'Server error' });
    }
};

module.exports.login = async (req, res) => {
    try {
        const { email, password } = req.body;
        const user = await UserModel.findOne
        ({ email })
        .select('+password'); 
        if (!user) {
            return res.status(400).json({ message: 'Invalid credentials' });
        }
        
        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.status(400).json({ message: 'Invalid credentials' });
        }
        const token = jwt.sign({ userId: user._id }, 
            process.env.JWT_SECRET, { expiresIn: '1h' });
        res.cookie('token', token);

        res.json({ token,user });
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
        res.send(req.user);
    } catch (error) {
        res.status(500).json({ message: 'Server error' });
    }
};