const express = require('express');
const { auth } = require('../middleware/auth');
const Template = require('../models/Template');
const router = express.Router();

router.post('/', auth, async (req, res) => {
  const t = new Template({ ...req.body, business: req.user._id });
  await t.save();
  res.json(t);
});

router.get('/', auth, async (req, res) => {
  const t = await Template.find({ business: req.user._id });
  res.json(t);
});

module.exports = router;
