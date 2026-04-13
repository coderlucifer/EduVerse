const jwt = require('jsonwebtoken');
const User = require('../models/User');

const protect = async (req, res, next) => {
  let token = req.headers.authorization?.split(' ')[1];
  console.log('Token received:', token ? 'YES' : 'NO');
  
  if (!token) return res.status(401).json({ message: 'Not authorized' });

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    console.log('Decoded user id:', decoded.id);
    req.user = await User.findById(decoded.id).select('-password');
    console.log('User found:', req.user ? req.user.email : 'NOT FOUND');
    next();
  } catch (err) {
    console.error('Auth error:', err.message);
    res.status(401).json({ message: 'Token invalid' });
  }
};

module.exports = { protect };