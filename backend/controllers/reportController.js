const Report = require('../models/Report');

// @desc    Submit a scam report
// @route   POST /api/report
exports.submitReport = async (req, res) => {
  try {
    const { reportType, reportData, description } = req.body;

    if (!reportType || !reportData) {
      return res.status(400).json({ success: false, message: 'Please provide reportType and reportData.' });
    }

    const report = await Report.create({
      reportType,
      reportData,
      description: description || ''
    });

    res.status(201).json({
      success: true,
      message: 'Report submitted successfully. Thank you for helping keep others safe!',
      data: { id: report._id }
    });
  } catch (error) {
    console.error('Report submission error:', error);
    res.status(500).json({ success: false, message: 'Error submitting report.' });
  }
};
