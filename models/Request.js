const mongoose = require('mongoose');

const RequestSchema = new mongoose.Schema({
  name: String,
  phone: String,
  email: String,
  service: String,
  description: String,
  date: Date,
  status: { type: String, default: 'Pending' }
});

module.exports = mongoose.model('Request', RequestSchema);