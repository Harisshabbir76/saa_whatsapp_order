// utils/jwt.js
const jwt = require('jsonwebtoken');

function genAccessToken(user) {
  return jwt.sign(
    { 
      id: user._id, 
      role: user.role,
      email: user.email 
    }, 
    process.env.JWT_SECRET, 
    { expiresIn: process.env.ACCESS_TOKEN_EXPIRES || '15m' }
  );
}

function genRefreshToken(user) {
  return jwt.sign(
    { 
      id: user._id 
    }, 
    process.env.JWT_REFRESH_SECRET, 
    { expiresIn: process.env.REFRESH_TOKEN_EXPIRES || '7d' }
  );
}

module.exports = { genAccessToken, genRefreshToken };