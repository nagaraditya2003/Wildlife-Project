const express   = require('express');
const Detection = require('../models/Detection');
const router    = express.Router();

// GET /api/species — unique identified species from detection history
router.get('/', async (req, res) => {
  try {
    const species = await Detection.find({ identified: true })
      .sort({ createdAt: -1 });

    // Deduplicate by scientific name
    const seen = new Set();
    const unique = species.filter(s => {
      if (seen.has(s.scientific_name)) return false;
      seen.add(s.scientific_name);
      return true;
    });

    res.json({ success: true, data: unique });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;