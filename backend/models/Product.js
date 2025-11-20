const mongoose = require('mongoose');

const ProductSchema = new mongoose.Schema({
  business: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  title: String,
  description: String,
  price: Number,
  sku: String,
  stock: { type: Number, default: 0 },
  categories: [String],
  image: String,
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Product', ProductSchema);
