const mongoose = require('mongoose');

const OrderSchema = new mongoose.Schema({
  business: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  customerName: String,
  phone: String,
  whatsappMessage: String,
  items: [{
    productId: { type: mongoose.Schema.Types.ObjectId, ref: 'Product' },
    title: String,
    quantity: Number,
    price: Number
  }],
  total: Number,
  paymentMethod: { type: String },
  deliveryAddress: String,
  status: { type: String, enum: ['Pending','Confirmed','Packed','Shipped','Delivered','Canceled'], default: 'Pending' },
  isNewCustomer: { type: Boolean, default: true },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Order', OrderSchema);
