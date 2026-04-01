const express   = require('express');
const Detection = require('../models/Detection');
const router    = express.Router();

// POST /api/detections — called by "Save to Species Database" button
router.post('/', async (req, res) => {
  try {
    const detection = new Detection(req.body);
    await detection.save();
    res.json({ success: true, message: 'Saved to database!' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET /api/detections — all detections newest first
router.get('/', async (req, res) => {
  try {
    const detections = await Detection.find().sort({ createdAt: -1 }).limit(100);
    res.json({ success: true, data: detections });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET /api/detections/:id
router.get('/:id', async (req, res) => {
  try {
    const detection = await Detection.findById(req.params.id);
    if (!detection) return res.status(404).json({ error: 'Not found' });
    res.json({ success: true, data: detection });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// DELETE /api/detections/:id
router.delete('/:id', async (req, res) => {
  try {
    await Detection.findByIdAndDelete(req.params.id);
    res.json({ success: true, message: 'Deleted' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;