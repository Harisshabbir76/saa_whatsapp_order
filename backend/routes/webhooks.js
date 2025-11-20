const express = require('express');
const router = express.Router();
const bodyParser = require('body-parser');
const Order = require('../models/Order');
const User = require('../models/User');
const Product = require('../models/Product');
const stripe = require('stripe')(process.env.STRIPE_SECRET);

// Stripe webhook (raw body)
router.post('/stripe', bodyParser.raw({type: 'application/json'}), async (req, res) => {
  const sig = req.headers['stripe-signature'];
  try {
    const event = stripe.webhooks.constructEvent(req.body, sig, process.env.STRIPE_WEBHOOK_SECRET);
    if (event.type === 'checkout.session.completed') {
      const session = event.data.object;
      const customerEmail = session.customer_details?.email;
      const user = await User.findOne({ email: customerEmail });
      if (user) {
        user.plan.active = true;
        user.plan.stripeCustomerId = session.customer;
        // store subscription id if present
        user.plan.planName = 'premium';
        await user.save();
      }
    }
    // handle subscription update/cancel etc
    if (event.type === 'invoice.payment_failed') {
      // find user and deactivate
    }
    res.json({ received: true });
  } catch (err) {
    console.error('Stripe webhook error', err);
    res.status(400).send(`Webhook Error: ${err.message}`);
  }
});

// WhatsApp webhook (POST from provider) - use JSON body
router.post('/whatsapp', async (req, res) => {
  // Providers have different body shapes; adapt as needed.
  // This demo assumes provider posts message text, phone, timestamp, businessId (optional)
  try {
    const body = req.body;
    // Example shapes:
    // Twilio: body.Body, body.From
    // WhatsApp Cloud API: entry[0].changes[0].value.messages[0].text.body
    let text = '';
    let from = '';
    if (body.Body) { // twilio
      text = body.Body;
      from = body.From;
    } else if (body.entry) {
      const msg = body.entry?.[0]?.changes?.[0]?.value?.messages?.[0];
      text = msg?.text?.body || msg?.caption || '';
      from = msg?.from;
    } else {
      // ultramsg or custom
      text = body.message || body.text || '';
      from = body.phone || body.from || '';
    }

    // find business by connected number (assuming you store mapping)
    // For MVP: find first business (improve later)
    const business = await User.findOne({}); // implement mapping later
    if (!business) return res.status(200).json({ message: 'No business' });

    // Simple order detection heuristics
    const lower = (text || '').toLowerCase();
    const orderKeywords = ['order', 'i want', 'send me', 'buy', 'purchase', 'price', 'how much'];
    const isOrder = orderKeywords.some(k => lower.includes(k));

    // Attempt to extract quantity and product title (very naive)
    let items = [];
    // Try to find numbers
    const quantityMatch = text.match(/(\d+)\s+(pcs|pieces|items|x)|(\bx\s*\d+\b)/i);
    const q = quantityMatch ? parseInt((quantityMatch[1]||quantityMatch[3])?.replace(/\D/g,'')) : 1;

    // Try match a product by title keyword
    const products = await Product.find({ business: business._id });
    let matched = null;
    for (const p of products) {
      if (text.toLowerCase().includes(p.title.toLowerCase())) {
        matched = p;
        break;
      }
    }
    if (matched) {
      items.push({ productId: matched._id, title: matched.title, quantity: q || 1, price: matched.price });
    } else if (isOrder) {
      // set a placeholder item
      items.push({ title: 'Manual Item', quantity: q || 1, price: 0 });
    }

    const newOrder = new Order({
      business: business._id,
      customerName: '', // could be collected later
      phone: from,
      whatsappMessage: text,
      items,
      total: items.reduce((s,i)=>s+(i.price||0)*(i.quantity||1),0),
      paymentMethod: 'whatsapp',
      isNewCustomer: true
    });
    await newOrder.save();

    // TODO: send auto-reply using provider (Twilio API / Cloud API)
    res.json({ message: 'ok', orderId: newOrder._id });
  } catch (err) {
    console.error('WhatsApp webhook error', err);
    res.status(200).json({ message: 'error' });
  }
});

module.exports = router;
