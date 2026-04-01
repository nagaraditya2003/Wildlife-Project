const mongoose = require('mongoose');

const ActivistSchema = new mongoose.Schema({
  name:      { type: String, required: true },
  email:     { type: String, required: true },
  phone:     { type: String },
  message:   { type: String },
  location:  { type: String },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Activist', ActivistSchema);