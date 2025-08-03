const checkPremium = async (req, res, next) => {
    const user = req.user;
    if (!user.isPremium || !user.premiumExpiresAt || new Date() > user.premiumExpiresAt||!user) {
      return res.status(403).json({ message: 'Premium expired or not active'});
    }
    next();
  };
  module.exports = checkPremium