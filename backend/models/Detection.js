const mongoose = require('mongoose');

const DetectionSchema = new mongoose.Schema({
  type: {
    type: String,
    enum: ['image', 'audio', 'video'],
    required: true
  },
  image:               { type: String, default: '' }, // ← base64 image stored here
  identified:          { type: Boolean, default: false },
  confidence:          { type: Number, default: 0 },
  common_name:         { type: String, default: 'Unknown' },
  scientific_name:     { type: String, default: 'Unknown' },
  family:              { type: String, default: 'Unknown' },
  order:               { type: String, default: 'Unknown' },
  iucn_status:         { type: String, default: 'Not Evaluated' },
  population_trend:    { type: String, default: 'Unknown' },
  estimated_population:{ type: String, default: 'Unknown' },
  habitat:             [String],
  geographic_range:    [String],
  threats:             [String],
  conservation_actions:[String],
  interesting_facts:   [String],
  similar_species:     [String],
  reason_not_identified: { type: String, default: '' },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Detection', DetectionSchema);