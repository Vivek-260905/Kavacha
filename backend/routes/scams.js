const express = require('express');
const router = express.Router();
const { getScams } = require('../controllers/scamController');

// GET /api/scams
router.get('/', getScams);

module.exports = router;
