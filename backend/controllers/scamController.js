// @desc    Get list of common scams for awareness
// @route   GET /api/scams
exports.getScams = async (req, res) => {
  try {
    const scams = [
      {
        id: 1,
        title: 'Digital Arrest Scam',
        icon: '🚔',
        description: 'Scammers impersonate police, CBI, or government officials and claim you are under "digital arrest". They demand immediate payment to avoid arrest.',
        tips: [
          'No government agency conducts "digital arrests"',
          'Police will never ask for money over the phone',
          'Hang up and verify with local police station'
        ],
        riskLevel: 'high'
      },
      {
        id: 2,
        title: 'Fake Bank Messages',
        icon: '🏦',
        description: 'Fraudsters send SMS or WhatsApp messages pretending to be from your bank, asking you to update KYC, verify account, or click a link.',
        tips: [
          'Banks never ask for OTP, PIN, or password via SMS',
          'Check the sender number — banks use official short codes',
          'Visit your bank branch or official app directly'
        ],
        riskLevel: 'high'
      },
      {
        id: 3,
        title: 'UPI Fraud',
        icon: '💸',
        description: 'Scammers send collect requests disguised as payments, or ask you to enter your UPI PIN to "receive" money. You can NEVER receive money by entering your PIN.',
        tips: [
          'You NEVER need to enter PIN to receive money',
          'Be wary of collect requests from unknown IDs',
          'Verify the sender before approving any request'
        ],
        riskLevel: 'high'
      },
      {
        id: 4,
        title: 'Phishing Links',
        icon: '🔗',
        description: 'Fake websites that look like real ones (Paytm, SBI, Amazon) designed to steal your login credentials, bank details, or personal information.',
        tips: [
          'Check the URL carefully — look for misspellings',
          'Never enter passwords on links received via SMS/WhatsApp',
          'Use official apps downloaded from Play Store/App Store'
        ],
        riskLevel: 'high'
      },
      {
        id: 5,
        title: 'Lottery & Prize Scam',
        icon: '🎰',
        description: 'Messages claiming you have won a lottery, prize, or cashback. They ask for a "processing fee" or your bank details to claim the prize.',
        tips: [
          'You cannot win a lottery you never entered',
          'Legitimate prizes never require upfront payment',
          'Never share bank details for "prize claiming"'
        ],
        riskLevel: 'medium'
      },
      {
        id: 6,
        title: 'Job & Earning Scam',
        icon: '💼',
        description: 'Offers of easy work-from-home jobs or high-paying tasks like "liking videos" or "rating products". They eventually ask for investment money.',
        tips: [
          'No legitimate job asks you to pay money first',
          'Be skeptical of unrealistic earning promises',
          'Verify the company through official channels'
        ],
        riskLevel: 'medium'
      },
      {
        id: 7,
        title: 'OTP Sharing Scam',
        icon: '🔐',
        description: 'Someone calls pretending to be from your bank, delivery service, or government, and asks you to share an OTP that was sent to your phone.',
        tips: [
          'NEVER share OTP with anyone, even if they claim to be from your bank',
          'OTP is meant only for your use',
          'Banks and services will never call asking for OTP'
        ],
        riskLevel: 'high'
      },
      {
        id: 8,
        title: 'Fake Customer Support',
        icon: '📞',
        description: 'Scammers post fake customer support numbers on Google. When you call, they install remote access apps on your phone and steal your money.',
        tips: [
          'Only use customer support numbers from official websites/apps',
          'Never install apps like AnyDesk or TeamViewer when asked by "support"',
          'Never share your screen with unknown people'
        ],
        riskLevel: 'high'
      }
    ];

    res.json({
      success: true,
      count: scams.length,
      data: scams
    });
  } catch (error) {
    console.error('Get scams error:', error);
    res.status(500).json({ success: false, message: 'Error fetching scam information.' });
  }
};
