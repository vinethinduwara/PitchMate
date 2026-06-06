const jwt = require('jsonwebtoken');
const User = require('../models/User');

/**
 * JWT verification middleware.
 * - Reads Bearer token from Authorization header
 * - Verifies token signature and expiration
 * - Loads user from DB and attaches to req.user
 * - Returns 401 for missing, invalid, or expired tokens
 */
const protect = async (req, res, next) => {
  let token;

  // Extract token from "Authorization: Bearer <token>"
  if (
    req.headers.authorization &&
    req.headers.authorization.startsWith('Bearer')
  ) {
    token = req.headers.authorization.split(' ')[1];
  }

  if (!token) {
    return res.status(401).json({
      success: false,
      message: 'Not authorized. No token provided.',
    });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // Fetch user and exclude password field
    const user = await User.findById(decoded.userId).select('-password');

    if (!user) {
      return res.status(401).json({
        success: false,
        message: 'Not authorized. User not found.',
      });
    }

    req.user = user;
    next();
  } catch (error) {
    return res.status(401).json({
      success: false,
      message: 'Not authorized. Invalid or expired token.',
    });
  }
};

module.exports = { protect };
