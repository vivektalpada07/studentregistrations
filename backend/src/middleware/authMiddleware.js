// middleware/authMiddleware.js
// Express middleware that protects routes by validating JWT tokens
// Attach to any route that requires authentication

const { verifyToken } = require('../utils/jwtUtils');
const Student = require('../models/Student');

/**
 * protect middleware
 * Checks the Authorization header for a valid Bearer token
 * If valid, attaches the authenticated student to req.student
 */
const protect = async (req, res, next) => {
  try {
    let token;

    // Check Authorization header for Bearer token
    const authHeader = req.headers.authorization;
    if (authHeader && authHeader.startsWith('Bearer ')) {
      token = authHeader.split(' ')[1];
    }

    if (!token) {
      return res.status(401).json({ message: 'Not authorised. No token provided.' });
    }

    // Verify and decode the token
    const decoded = verifyToken(token);

    // Attach student (without password) to request object
    req.student = await Student.findById(decoded.id).select('-password');

    if (!req.student) {
      return res.status(401).json({ message: 'Student not found.' });
    }

    next();
  } catch (error) {
    console.error('[Auth Middleware] Token verification failed:', error.message);
    return res.status(401).json({ message: 'Not authorised. Invalid token.' });
  }
};

module.exports = { protect };
