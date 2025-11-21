const jwt = require('jsonwebtoken');

const getJwtSecret = () => {
  if (!process.env.JWT_SECRET) {
    throw new Error('JWT_SECRET is not set.');
  }
  return process.env.JWT_SECRET;
};

const getJwtExpiry = () => process.env.JWT_EXPIRES_IN || '1h';

const generateToken = (payload = {}) =>
  jwt.sign(payload, getJwtSecret(), { expiresIn: getJwtExpiry() });

module.exports = {
  generateToken,
};

