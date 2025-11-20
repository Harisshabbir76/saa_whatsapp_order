// routes/auth.js
const express = require('express');
const bcrypt = require('bcryptjs');
const Joi = require('joi');
const User = require('../models/User');
const { genAccessToken, genRefreshToken } = require('../utils/jwt');
const router = express.Router();
const jwt = require('jsonwebtoken');

// Register
router.post('/register', async (req, res) => {
  const schema = Joi.object({
    name: Joi.string().required(),
    email: Joi.string().email().required(),
    password: Joi.string().min(6).required(),
    businessName: Joi.string().optional(),
    phone: Joi.string().optional()
  });
  
  const { error } = schema.validate(req.body);
  if (error) return res.status(400).json({ message: error.details[0].message });
  
  try {
    const { name, email, password, businessName, phone } = req.body;
    
    // Check if user exists with email
    const existing = await User.findOne({ email });
    if (existing) {
      return res.status(400).json({ 
        message: 'Email already exists. Please login instead.' 
      });
    }
    
    const hashed = await bcrypt.hash(password, 10);
    const user = new User({ 
      name, 
      email, 
      password: hashed, 
      businessName, 
      phone,
      authProvider: 'local'
    });
    
    await user.save();
    
    const access = genAccessToken(user);
    const refresh = genRefreshToken(user);
    user.refreshToken = refresh;
    await user.save();
    
    res.json({ 
      user: { 
        id: user._id, 
        email: user.email, 
        name: user.name,
        role: user.role,
        plan: user.plan,
        authProvider: user.authProvider
      }, 
      access, 
      refresh 
    });
  } catch (err) {
    console.error('Registration error:', err);
    res.status(500).json({ message: 'Server error during registration' });
  }
});

// Login
router.post('/login', async (req, res) => {
  const schema = Joi.object({ 
    email: Joi.string().email().required(), 
    password: Joi.string().required() 
  });
  
  const { error } = schema.validate(req.body);
  if (error) return res.status(400).json({ message: error.details[0].message });
  
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    
    if (!user) {
      return res.status(400).json({ message: 'Invalid credentials' });
    }
    
    // Check if user registered via Google
    if (user.authProvider === 'google') {
      return res.status(400).json({ 
        message: 'This account uses Google authentication. Please login with Google.' 
      });
    }
    
    // Check if user has a password (should always be true for local auth)
    if (!user.password) {
      return res.status(400).json({ 
        message: 'This account requires password reset. Please use "Forgot Password".' 
      });
    }
    
    // Regular password check for local users
    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) {
      return res.status(400).json({ message: 'Invalid credentials' });
    }
    
    const access = genAccessToken(user);
    const refresh = genRefreshToken(user);
    user.refreshToken = refresh;
    await user.save();
    
    res.json({ 
      user: { 
        id: user._id, 
        email: user.email, 
        name: user.name, 
        role: user.role, 
        plan: user.plan,
        authProvider: user.authProvider 
      }, 
      access, 
      refresh 
    });
  } catch (err) {
    console.error('Login error:', err);
    res.status(500).json({ message: 'Server error during login' });
  }
});

// Refresh token
router.post('/refresh', async (req, res) => {
  const { refresh } = req.body;
  if (!refresh) return res.status(400).json({ message: 'No refresh token provided' });
  
  try {
    const payload = jwt.verify(refresh, process.env.JWT_REFRESH_SECRET);
    const user = await User.findById(payload.id);
    
    if (!user || user.refreshToken !== refresh) {
      return res.status(401).json({ message: 'Invalid refresh token' });
    }
    
    const access = genAccessToken(user);
    const newRefresh = genRefreshToken(user);
    user.refreshToken = newRefresh;
    await user.save();
    
    res.json({ access, refresh: newRefresh });
  } catch (err) {
    console.error('Refresh token error:', err);
    return res.status(401).json({ message: 'Invalid refresh token' });
  }
});

module.exports = router;