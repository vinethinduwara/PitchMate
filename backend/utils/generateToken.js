const jwt = require('jsonwebtoken');

/**
 * Generate a signed JWT containing userId and role.
 * Token expires in 7 days (configured via JWT_EXPIRES_IN env var).
 *
 * @param {string} userId - MongoDB ObjectId of the user
 * @param {string} role   - User role (player | coach | selector | admin)
 * @returns {string} Signed JWT token
 */
const generateToken = (userId, role) => {
  return jwt.sign(
    { userId, role },
    process.env.JWT_SECRET,
    { expiresIn: process.env.JWT_EXPIRES_IN || '7d' }
  );
};

module.exports = generateToken;
