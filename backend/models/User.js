// models/User.js
const mongoose = require('mongoose');

const UserSchema = new mongoose.Schema({
  name: { type: String },
  email: { type: String, unique: true, index: true },
  password: { type: String },
  role: { type: String, enum: ['admin','business'], default: 'business' },
  businessName: { type: String },
  phone: { type: String },
  
  // OAuth fields
  googleId: { type: String, sparse: true },
  avatar: { type: String },
  authProvider: { 
    type: String, 
    enum: ['local', 'google'], 
    default: 'local' 
  },
  
  plan: {
    active: { type: Boolean, default: false },
    stripeCustomerId: String,
    stripeSubscriptionId: String,
    planName: String,
    planType: { type: String, enum: ['free','monthly','yearly'], default: 'free' },
    expiresAt: Date
  },
  refreshToken: { type: String, default: null },
  createdAt: { type: Date, default: Date.now }
});

// Compound index for googleId
UserSchema.index({ googleId: 1 }, { sparse: true });

module.exports = mongoose.model('User', UserSchema);