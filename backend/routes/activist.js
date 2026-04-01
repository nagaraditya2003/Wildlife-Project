const express  = require('express');
const Activist = require('../models/Activist');
const router   = express.Router();

// POST /api/activist — submit activist form
router.post('/', async (req, res) => {
  try {
    const { name, email, phone, message, location } = req.body;
    if (!name || !email) return res.status(400).json({ error: 'Name and email are required' });

    const activist = new Activist({ name, email, phone, message, location });
    await activist.save();

    res.json({ success: true, message: 'Thank you for joining the cause!' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET /api/activist — get all activists (admin use)
router.get('/', async (req, res) => {
  try {
    const activists = await Activist.find().sort({ createdAt: -1 });
    res.json({ success: true, data: activists });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;