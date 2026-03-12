const mongoose = require('mongoose');

const upiRequestSchema = new mongoose.Schema({
  upiId: {
    type: String,
    required: true
  },
  message: {
    type: String,
    default: ''
  },
  riskLevel: {
    type: String,
    enum: ['safe', 'suspicious', 'scam'],
    required: true
  },
  merchantVerified: {
    type: Boolean,
    default: false
  },
  trustScore: {
    type: Number,
    min: 0,
    max: 100,
    required: true
  },
  analysisResult: {
    type: mongoose.Schema.Types.Mixed,
    required: true
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('UpiRequest', upiRequestSchema);
