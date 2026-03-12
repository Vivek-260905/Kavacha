/**
 * Message Analyzer - Rule-based scam detection for messages
 * Detects social engineering patterns, phishing keywords, urgency tactics
 */

// Scam keyword patterns (English + Hindi)
const SCAM_PATTERNS = {
  authority_impersonation: {
    weight: 25,
    patterns: [
      /\b(rbi|reserve bank|police|cbi|income tax|cyber cell|digital arrest)\b/i,
      /\b(government|sarkari|modi|pradhan mantri)\b/i,
      /(पुलिस|सरकार|आयकर|सीबीआई|डिजिटल अरेस्ट|गिरफ्तार)/i
    ]
  },
  urgency_fear: {
    weight: 20,
    patterns: [
      /\b(urgent|immediately|within \d+ hours?|act now|last chance|expired?)\b/i,
      /\b(blocked?|suspended|deactivated?|frozen|seized)\b/i,
      /\b(arrested|warrant|legal action|penalty|fine)\b/i,
      /(तुरंत|अभी|जल्दी|ब्लॉक|बंद हो जाएगा|गिरफ्तार)/i
    ]
  },
  financial_lure: {
    weight: 20,
    patterns: [
      /\b(lottery|won|winner|prize|cashback|reward|bonus|refund)\b/i,
      /₹\s*\d+[\d,]*\s*(won|credit|cashback|prize)/i,
      /\b(free money|earn from home|guaranteed income)\b/i,
      /(लॉटरी|इनाम|कैशबैक|जीत|फ्री)/i
    ]
  },
  personal_info_request: {
    weight: 30,
    patterns: [
      /\b(otp|pin|cvv|password|aadhaar|aadhar|pan card|bank details)\b/i,
      /\b(share|send|verify|confirm|update).{0,20}(otp|pin|password|details)\b/i,
      /\b(click here|tap here|open link)\b/i,
      /(ओटीपी|पिन|पासवर्ड|आधार|बैंक डिटेल्स)/i
    ]
  },
  kyc_scam: {
    weight: 15,
    patterns: [
      /\b(kyc|know your customer).{0,20}(expire|update|verify|complete|pending)\b/i,
      /\b(complete kyc|kyc verification|kyc update)\b/i,
      /(केवाईसी|KYC).{0,15}(करें|अपडेट|वेरिफ)/i
    ]
  }
};

// Suspicious URL patterns within messages
const URL_IN_MESSAGE_PATTERNS = [
  /https?:\/\/bit\.ly\//i,
  /https?:\/\/tinyurl\.com\//i,
  /https?:\/\/t\.co\//i,
  /https?:\/\/\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}/i,
  /https?:\/\/[a-z0-9-]+(paytm|gpay|phonepe|sbi|hdfc|icici)[a-z0-9-]*\.[a-z]+/i
];

const axios = require('axios');

async function analyzeMessage(text) {
  if (!text || typeof text !== 'string') {
    return {
      trustScore: 100,
      riskLevel: 'safe',
      threats: [],
      explanation: 'No text provided for analysis.'
    };
  }

  const threats = [];
  let totalRiskScore = 0;

  // 1. Rule-based analysis
  for (const [category, config] of Object.entries(SCAM_PATTERNS)) {
    for (const pattern of config.patterns) {
      const matches = text.match(pattern);
      if (matches) {
        threats.push({
          category: category.replace(/_/g, ' '),
          matched: matches[0],
          severity: config.weight >= 25 ? 'high' : config.weight >= 15 ? 'medium' : 'low'
        });
        totalRiskScore += config.weight;
        break; 
      }
    }
  }

  // 2. ML-based analysis (optional/dynamic)
  let mlResult = null;
  try {
    // Calling our Python Flask microservice
    const response = await axios.post('http://localhost:5001/predict', { text }, { timeout: 2000 });
    if (response.data.success) {
      mlResult = response.data.data;
      if (mlResult.is_scam) {
        threats.push({
          category: 'ML prediction',
          detail: `Model predicted as scam with ${Math.round(mlResult.scam_probability * 100)}% confidence`,
          severity: mlResult.scam_probability > 0.8 ? 'high' : 'medium'
        });
        // Integrate ML score into total risk (weighted)
        totalRiskScore = Math.max(totalRiskScore, mlResult.risk_score);
      }
    }
  } catch (err) {
    console.error('ML service error:', err.message);
    // Continue with rule-based if ML service is down
  }

  // 3. Check for suspicious URLs in message
  for (const urlPattern of URL_IN_MESSAGE_PATTERNS) {
    if (urlPattern.test(text)) {
      threats.push({
        category: 'suspicious url',
        matched: text.match(urlPattern)[0],
        severity: 'high'
      });
      totalRiskScore += 20;
      break;
    }
  }

  // Cap risk score at 100
  totalRiskScore = Math.min(totalRiskScore, 100);

  // Calculate trust score (inverse of risk)
  const trustScore = Math.max(0, 100 - totalRiskScore);

  // Determine risk level
  let riskLevel;
  if (trustScore >= 70) {
    riskLevel = 'safe';
  } else if (trustScore >= 40) {
    riskLevel = 'suspicious';
  } else {
    riskLevel = 'scam';
  }

  // Generate explanation
  let explanation;
  if (threats.length === 0) {
    explanation = 'This message appears to be safe. No scam patterns detected.';
  } else {
    const categories = threats.map(t => t.category).join(', ');
    explanation = `Detected ${threats.length} threat indicator(s): ${categories}. ` +
      (riskLevel === 'scam'
        ? 'This message is very likely a scam. Do NOT share any personal information or click any links.'
        : 'Exercise caution with this message. Verify the sender before taking any action.');
  }

  return {
    trustScore,
    riskLevel,
    threats,
    explanation,
    mlDetails: mlResult
  };
}

module.exports = { analyzeMessage };
