const express = require('express');
const { auth } = require('../middleware/auth');
const Order = require('../models/Order');
const Product = require('../models/Product');

const router = express.Router();

/* ------------------------------------
   CREATE ORDER (manual/admin)
------------------------------------- */
router.post('/', auth, async (req, res) => {
  try {
    const order = new Order({
      ...req.body,
      business: req.user._id,
    });

    await order.save();
    res.json(order);
  } catch (err) {
    console.error("Create Order Error:", err);
    res.status(500).json({ message: 'Server error' });
  }
});

/* ------------------------------------
   LIST ORDERS WITH FILTERS
------------------------------------- */
router.get('/', auth, async (req, res) => {
  try {
    const { status, from, to, newCustomer } = req.query;

    const q = { business: req.user._id };

    if (status) q.status = status;
    if (newCustomer) q.isNewCustomer = newCustomer === 'true';

    if (from || to) q.createdAt = {};
    if (from) q.createdAt.$gte = new Date(from);
    if (to) q.createdAt.$lte = new Date(to);

    const orders = await Order.find(q).sort({ createdAt: -1 });

    res.json(orders);
  } catch (err) {
    console.error("List Orders Error:", err);
    res.status(500).json({ message: 'Server error' });
  }
});

/* ------------------------------------
   GET ONE ORDER
------------------------------------- */
router.get('/:id', auth, async (req, res) => {
  try {
    const order = await Order.findOne({
      _id: req.params.id,
      business: req.user._id,
    });

    if (!order) return res.status(404).json({ message: 'Not found' });

    res.json(order);
  } catch (err) {
    console.error("Get One Order Error:", err);
    res.status(500).json({ message: 'Server error' });
  }
});

/* ------------------------------------
   UPDATE ORDER STATUS ONLY
------------------------------------- */
router.put('/:id/status', auth, async (req, res) => {
  try {
    const { status } = req.body;

    const order = await Order.findOneAndUpdate(
      { _id: req.params.id, business: req.user._id },
      { status },
      { new: true }
    );

    if (!order) return res.status(404).json({ message: 'Not found' });

    res.json(order);
  } catch (err) {
    console.error("Update Order Status Error:", err);
    res.status(500).json({ message: 'Server error' });
  }
});

/* ------------------------------------
   UPDATE ENTIRE ORDER
   (used by chat reply append from frontend)
------------------------------------- */
router.put('/:id', auth, async (req, res) => {
  try {
    const order = await Order.findOneAndUpdate(
      { _id: req.params.id, business: req.user._id },
      req.body,
      { new: true }
    );

    if (!order) {
      return res.status(404).json({ message: 'Order not found' });
    }

    res.json(order);
  } catch (error) {
    console.error('Update Entire Order Error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
