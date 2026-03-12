/**
 * URL Analyzer - Rule-based URL reputation and phishing detection
 */

// Known suspicious TLDs
const SUSPICIOUS_TLDS = ['.xyz', '.top', '.click', '.buzz', '.info', '.tk', '.ml', '.ga', '.cf', '.gq', '.work', '.loan', '.racing'];

// Legitimate domains (for typosquatting detection)
const LEGITIMATE_DOMAINS = [
  'paytm', 'phonepe', 'googlepay', 'gpay', 'bhim',
  'sbi', 'hdfc', 'icici', 'pnb', 'axis', 'kotak',
  'amazon', 'flipkart', 'myntra', 'swiggy', 'zomato',
  'google', 'facebook', 'whatsapp', 'instagram', 'twitter'
];

// URL shortener domains
const URL_SHORTENERS = ['bit.ly', 'tinyurl.com', 't.co', 'goo.gl', 'ow.ly', 'is.gd', 'buff.ly', 'rb.gy'];

function analyzeUrl(urlString) {
  if (!urlString || typeof urlString !== 'string') {
    return {
      reputationScore: 100,
      riskLevel: 'safe',
      threats: [],
      explanation: 'No URL provided for analysis.'
    };
  }

  // Try to normalize URL
  let url;
  try {
    if (!urlString.startsWith('http://') && !urlString.startsWith('https://')) {
      urlString = 'http://' + urlString;
    }
    url = new URL(urlString);
  } catch (e) {
    return {
      reputationScore: 30,
      riskLevel: 'suspicious',
      threats: [{ category: 'invalid url', severity: 'medium', detail: 'URL format is invalid or malformed' }],
      explanation: 'This URL appears malformed and could not be parsed properly. Exercise caution.'
    };
  }

  const threats = [];
  let riskScore = 0;
  const hostname = url.hostname.toLowerCase();
  const fullUrl = url.href.toLowerCase();

  // 1. Check for IP-based URLs
  const ipPattern = /^\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}$/;
  if (ipPattern.test(hostname)) {
    threats.push({ category: 'ip-based url', severity: 'high', detail: 'URL uses an IP address instead of domain name' });
    riskScore += 30;
  }

  // 2. Check for suspicious TLDs
  for (const tld of SUSPICIOUS_TLDS) {
    if (hostname.endsWith(tld)) {
      threats.push({ category: 'suspicious tld', severity: 'medium', detail: `Uses suspicious TLD: ${tld}` });
      riskScore += 15;
      break;
    }
  }

  // 3. Check for typosquatting
  for (const legit of LEGITIMATE_DOMAINS) {
    // Check if domain contains the legitimate brand name but isn't the real domain
    if (hostname.includes(legit) && !hostname.endsWith(`${legit}.com`) && !hostname.endsWith(`${legit}.in`) && !hostname.endsWith(`${legit}.co.in`)) {
      threats.push({ category: 'typosquatting', severity: 'high', detail: `Domain mimics "${legit}" but is not the official website` });
      riskScore += 35;
      break;
    }
  }

  // 4. Check for URL shorteners
  for (const shortener of URL_SHORTENERS) {
    if (hostname === shortener || hostname.endsWith('.' + shortener)) {
      threats.push({ category: 'url shortener', severity: 'medium', detail: `Uses URL shortening service: ${shortener}` });
      riskScore += 15;
      break;
    }
  }

  // 5. Check for excessive subdomains
  const subdomainCount = hostname.split('.').length - 2;
  if (subdomainCount >= 3) {
    threats.push({ category: 'excessive subdomains', severity: 'medium', detail: `URL has ${subdomainCount} subdomains which is unusual` });
    riskScore += 10;
  }

  // 6. Check for HTTP (non-HTTPS)
  if (url.protocol === 'http:') {
    threats.push({ category: 'insecure connection', severity: 'low', detail: 'URL uses HTTP instead of HTTPS' });
    riskScore += 10;
  }

  // 7. Check for suspicious keywords in domain or path
  const suspiciousWords = ['login', 'verify', 'secure', 'account', 'update', 'confirm', 'banking', 'password', 'bank', 'wallet', 'token', 'kyc'];
  let foundWord = null;
  
  // Check hostname (Highest risk)
  for (const word of suspiciousWords) {
    if (hostname.includes(word)) {
      foundWord = word;
      threats.push({ category: 'suspicious domain', severity: 'high', detail: `Domain contains phishing keyword: "${word}"` });
      riskScore += 25;
      break;
    }
  }

  // Check path (Medium risk)
  if (!foundWord) {
    for (const word of suspiciousWords) {
      if (url.pathname.toLowerCase().includes(word)) {
        threats.push({ category: 'suspicious path', severity: 'medium', detail: `URL path contains "${word}" which is common in phishing` });
        riskScore += 15;
        break;
      }
    }
  }

  // 8. Check for very long URLs
  if (fullUrl.length > 200) {
    threats.push({ category: 'long url', severity: 'low', detail: 'URL is unusually long which can indicate obfuscation' });
    riskScore += 5;
  }

  // Cap risk score
  riskScore = Math.min(riskScore, 100);

  const reputationScore = Math.max(0, 100 - riskScore);

  let riskLevel;
  if (reputationScore >= 70) {
    riskLevel = 'safe';
  } else if (reputationScore >= 40) {
    riskLevel = 'suspicious';
  } else {
    riskLevel = 'scam';
  }

  let explanation;
  if (threats.length === 0) {
    explanation = 'This URL appears to be safe. No suspicious indicators detected.';
  } else {
    explanation = `Found ${threats.length} risk indicator(s). ` +
      (riskLevel === 'scam'
        ? 'This URL is very likely a phishing link. Do NOT enter any personal information on this website.'
        : 'Exercise caution before visiting this link. Verify the source.');
  }

  return {
    domain: hostname,
    reputationScore,
    riskLevel,
    threats,
    explanation
  };
}

module.exports = { analyzeUrl };
