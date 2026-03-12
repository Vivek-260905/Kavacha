/**
 * UPI Analyzer - Rule-based UPI payment request fraud detection
 */

// Known suspicious UPI patterns
const SUSPICIOUS_UPI_PATTERNS = [
  /^[a-z0-9]+@ybl$/i,   // Unknown YBL handles
  /^[a-z0-9]+@axl$/i,   // Unknown AXL handles
];

// Suspicious keywords in payment messages
const SCAM_MESSAGE_PATTERNS = {
  urgency: {
    weight: 25,
    patterns: [
      /\b(urgently?|immediately|right now|asap|within \d+)\b/i,
      /\b(pay now|transfer now|send now)\b/i,
      /(तुरंत|अभी|जल्दी करो|फ़ौरन)/i
    ]
  },
  authority: {
    weight: 30,
    patterns: [
      /\b(rbi|police|court|government|tax|fine|penalty|challan)\b/i,
      /\b(officer|inspector|commissioner)\b/i,
      /(पुलिस|ऑफिसर|अधिकारी|जुर्माना|चालान)/i
    ]
  },
  too_good: {
    weight: 20,
    patterns: [
      /\b(cashback|reward|prize|lottery|won|winner|refund|bonus)\b/i,
      /\b(free|guaranteed|double|triple)\b/i,
      /(इनाम|कैशबैक|फ्री|जीत)/i
    ]
  },
  collect_request_scam: {
    weight: 35,
    patterns: [
      /\b(collect|request|receive money).{0,20}(pay|send|accept)\b/i,
      /\b(paying you|sending money|receiving).{0,20}(enter pin|approve)\b/i
    ]
  }
};

// Known legitimate UPI handles/merchants
const VERIFIED_HANDLES = [
  '@paytm', '@ybl', '@ibl', '@upi', '@oksbi', '@okaxis', '@okicici',
  '@apl', '@ratn', '@cnrb', '@sbi', '@pnb'
];

function analyzeUpi(upiId, message = '') {
  if (!upiId || typeof upiId !== 'string') {
    return {
      trustScore: 100,
      riskLevel: 'safe',
      merchantVerified: false,
      threats: [],
      explanation: 'No UPI ID provided for analysis.'
    };
  }

  const threats = [];
  let riskScore = 0;
  const upiLower = upiId.toLowerCase().trim();

  // 1. Validate UPI ID format
  const upiFormat = /^[a-zA-Z0-9._-]+@[a-zA-Z]+$/;
  if (!upiFormat.test(upiLower)) {
    threats.push({ category: 'invalid format', severity: 'high', detail: 'UPI ID format is invalid' });
    riskScore += 30;
  }

  // 2. Check if handle is from a known provider
  let merchantVerified = false;
  const handle = '@' + upiLower.split('@')[1];
  if (VERIFIED_HANDLES.includes(handle)) {
    // Known handle, slightly more trustworthy but still check other factors
    merchantVerified = false; // We can't truly verify merchants without API
  } else if (handle) {
    threats.push({ category: 'unknown provider', severity: 'medium', detail: `UPI handle "${handle}" is not a commonly recognized provider` });
    riskScore += 15;
  }

  // 3. Check for suspicious patterns in UPI ID itself
  // Look for IDs pretending to be official
  const officialPatterns = /\b(rbi|gov|police|tax|sbi\.official|hdfc\.official)\b/i;
  if (officialPatterns.test(upiLower)) {
    threats.push({ category: 'impersonation', severity: 'high', detail: 'UPI ID appears to impersonate an official entity' });
    riskScore += 35;
  }

  // 4. Analyze the payment message
  if (message && typeof message === 'string') {
    for (const [category, config] of Object.entries(SCAM_MESSAGE_PATTERNS)) {
      for (const pattern of config.patterns) {
        const matches = message.match(pattern);
        if (matches) {
          threats.push({
            category: category.replace(/_/g, ' '),
            matched: matches[0],
            severity: config.weight >= 30 ? 'high' : config.weight >= 20 ? 'medium' : 'low'
          });
          riskScore += config.weight;
          break;
        }
      }
    }
  }

  // 5. Check for high amount mentions in message
  const amountMatch = message.match(/₹\s*([\d,]+)/);
  if (amountMatch) {
    const amount = parseInt(amountMatch[1].replace(/,/g, ''), 10);
    if (amount >= 10000) {
      threats.push({ category: 'high amount', severity: 'medium', detail: `Payment request for ₹${amount.toLocaleString()} is a significant amount` });
      riskScore += 10;
    }
  }

  // Cap risk score
  riskScore = Math.min(riskScore, 100);

  const trustScore = Math.max(0, 100 - riskScore);

  let riskLevel;
  if (trustScore >= 70) {
    riskLevel = 'safe';
  } else if (trustScore >= 40) {
    riskLevel = 'suspicious';
  } else {
    riskLevel = 'scam';
  }

  let explanation;
  if (threats.length === 0) {
    explanation = 'This UPI request appears to be safe. No suspicious indicators detected. Always verify the recipient before sending money.';
  } else {
    explanation = `Found ${threats.length} risk indicator(s). ` +
      (riskLevel === 'scam'
        ? 'This UPI request is very likely fraudulent. Do NOT make this payment. Never share your UPI PIN with anyone.'
        : 'Exercise caution with this payment request. Verify the recipient through official channels.');
  }

  return {
    upiId: upiLower,
    trustScore,
    riskLevel,
    merchantVerified,
    threats,
    explanation,
    scamProbability: riskScore + '%'
  };
}

module.exports = { analyzeUpi };
