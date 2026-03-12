const mongoose = require('mongoose');

const urlSchema = new mongoose.Schema({
  url: {
    type: String,
    required: true
  },
  riskLevel: {
    type: String,
    enum: ['safe', 'suspicious', 'scam'],
    required: true
  },
  reputationScore: {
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

module.exports = mongoose.model('Url', urlSchema);
