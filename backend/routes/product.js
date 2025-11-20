const express = require('express');
const { auth } = require('../middleware/auth');
const Product = require('../models/Product');
const Joi = require('joi');
const router = express.Router();

// create
router.post('/', auth, async (req, res) => {
  const schema = Joi.object({
    title: Joi.string().required(),
    description: Joi.string().allow(''),
    price: Joi.number().required(),
    sku: Joi.string().allow(''),
    stock: Joi.number().integer().min(0).default(0),
    categories: Joi.array().items(Joi.string()).default([]),
    image: Joi.string().allow('')
  });
  const { error, value } = schema.validate(req.body);
  if (error) return res.status(400).json({ message: error.details[0].message });
  try {
    const product = new Product({ ...value, business: req.user._id });
    await product.save();
    res.json(product);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

// list
router.get('/', auth, async (req, res) => {
  const products = await Product.find({ business: req.user._id }).sort({ createdAt: -1 });
  res.json(products);
});

// update
router.put('/:id', auth, async (req, res) => {
  try {
    const product = await Product.findOneAndUpdate({ _id: req.params.id, business: req.user._id }, req.body, { new: true });
    if (!product) return res.status(404).json({ message: 'Not found' });
    res.json(product);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

// delete
router.delete('/:id', auth, async (req, res) => {
  try {
    const product = await Product.findOneAndDelete({ _id: req.params.id, business: req.user._id });
    if (!product) return res.status(404).json({ message: 'Not found' });
    res.json({ message: 'Deleted' });
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
