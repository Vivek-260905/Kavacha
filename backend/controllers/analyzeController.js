const { analyzeMessage } = require('../engine/messageAnalyzer');
const { analyzeUrl } = require('../engine/urlAnalyzer');
const { analyzeUpi } = require('../engine/upiAnalyzer');
const Message = require('../models/Message');
const Url = require('../models/Url');
const UpiRequest = require('../models/UpiRequest');

// @desc    Analyze a message for scam patterns
// @route   POST /api/analyze/message
exports.analyzeMessageHandler = async (req, res) => {
  try {
    const { text } = req.body;

    if (!text) {
      return res.status(400).json({ success: false, message: 'Please provide a message text to analyze.' });
    }

    const result = await analyzeMessage(text);

    // Save to database
    try {
      await Message.create({
        text,
        riskLevel: result.riskLevel,
        trustScore: result.trustScore,
        analysisResult: result
      });
    } catch (dbErr) {
      console.error('DB save error (message):', dbErr.message);
      // Don't fail the request if DB save fails
    }

    res.json({
      success: true,
      data: result
    });
  } catch (error) {
    console.error('Message analysis error:', error);
    res.status(500).json({ success: false, message: 'Error analyzing message.' });
  }
};

// @desc    Analyze a URL for phishing indicators
// @route   POST /api/analyze/url
exports.analyzeUrlHandler = async (req, res) => {
  try {
    const { url } = req.body;

    if (!url) {
      return res.status(400).json({ success: false, message: 'Please provide a URL to analyze.' });
    }

    const result = analyzeUrl(url);

    // Save to database
    try {
      await Url.create({
        url,
        riskLevel: result.riskLevel,
        reputationScore: result.reputationScore,
        analysisResult: result
      });
    } catch (dbErr) {
      console.error('DB save error (url):', dbErr.message);
    }

    res.json({
      success: true,
      data: result
    });
  } catch (error) {
    console.error('URL analysis error:', error);
    res.status(500).json({ success: false, message: 'Error analyzing URL.' });
  }
};

// @desc    Analyze a UPI request for fraud
// @route   POST /api/analyze/upi
exports.analyzeUpiHandler = async (req, res) => {
  try {
    const { upiId, message } = req.body;

    if (!upiId) {
      return res.status(400).json({ success: false, message: 'Please provide a UPI ID to analyze.' });
    }

    const result = analyzeUpi(upiId, message || '');

    // Save to database
    try {
      await UpiRequest.create({
        upiId,
        message: message || '',
        riskLevel: result.riskLevel,
        merchantVerified: result.merchantVerified,
        trustScore: result.trustScore,
        analysisResult: result
      });
    } catch (dbErr) {
      console.error('DB save error (upi):', dbErr.message);
    }

    res.json({
      success: true,
      data: result
    });
  } catch (error) {
    console.error('UPI analysis error:', error);
    res.status(500).json({ success: false, message: 'Error analyzing UPI request.' });
  }
};
