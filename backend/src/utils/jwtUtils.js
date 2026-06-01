// utils/jwtUtils.js
// JWT Authentication utility
// Handles token generation and verification using jsonwebtoken

const jwt = require('jsonwebtoken');

/**
 * Generate a JWT token for the given student ID
 * @param {string} studentId - MongoDB ObjectId of the student
 * @returns {string} Signed JWT token
 */
const generateToken = (studentId) => {
  return jwt.sign(
    { id: studentId },
    process.env.JWT_SECRET,
    { expiresIn: process.env.JWT_EXPIRES_IN || '1d' }
  );
};

/**
 * Verify and decode a JWT token
 * @param {string} token - JWT token string
 * @returns {object} Decoded payload { id, iat, exp }
 * @throws Will throw if token is invalid or expired
 */
const verifyToken = (token) => {
  return jwt.verify(token, process.env.JWT_SECRET);
};

module.exports = { generateToken, verifyToken };
