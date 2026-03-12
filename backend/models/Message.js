const mongoose = require('mongoose');

const messageSchema = new mongoose.Schema({
  text: {
    type: String,
    required: true
  },
  riskLevel: {
    type: String,
    enum: ['safe', 'suspicious', 'scam'],
    required: true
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

module.exports = mongoose.model('Message', messageSchema);
