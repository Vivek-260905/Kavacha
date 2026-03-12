const express = require('express');
const router = express.Router();
const {
  analyzeMessageHandler,
  analyzeUrlHandler,
  analyzeUpiHandler
} = require('../controllers/analyzeController');

// POST /api/analyze/message
router.post('/message', analyzeMessageHandler);

// POST /api/analyze/url
router.post('/url', analyzeUrlHandler);

// POST /api/analyze/upi
router.post('/upi', analyzeUpiHandler);

module.exports = router;
