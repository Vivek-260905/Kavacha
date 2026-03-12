const express = require('express');
const router = express.Router();
const { submitReport } = require('../controllers/reportController');

// POST /api/report
router.post('/', submitReport);

module.exports = router;
