const express = require('express');
const { auth, requireRole } = require('../middleware/auth');
const User = require('../models/User');
const router = express.Router();

// Admin-only: list all businesses
router.get('/users', auth, requireRole('admin'), async (req, res) => {
  const users = await User.find().sort({ createdAt: -1 });
  res.json(users);
});

// Enable / disable account
router.post('/users/:id/toggle', auth, requireRole('admin'), async (req, res) => {
  const user = await User.findById(req.params.id);
  if (!user) return res.status(404).json({ message: 'Not found' });
  user.plan.active = !user.plan.active;
  await user.save();
  res.json(user);
});

module.exports = router;
