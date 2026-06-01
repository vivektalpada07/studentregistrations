// routes/authRoutes.js
// Express router for authentication endpoints
// POST /api/auth/register - Register a new student
// POST /api/auth/login    - Login and receive JWT

const express = require('express');
const router = express.Router();
const Student = require('../models/Student');
const { generateToken } = require('../utils/jwtUtils');
const { protect } = require('../middleware/authMiddleware');

/**
 * @route   POST /api/auth/register
 * @desc    Register a new student
 * @access  Public
 */
router.post('/register', async (req, res) => {
  try {
    const { name, email, contactNumber, gender, password, confirmPassword } = req.body;

    // --- Validation ---
    if (!name || !email || !contactNumber || !gender || !password || !confirmPassword) {
      return res.status(400).json({ message: 'All fields are required.' });
    }

    if (password !== confirmPassword) {
      return res.status(400).json({ message: 'Passwords do not match.' });
    }

    if (password.length < 6) {
      return res.status(400).json({ message: 'Password must be at least 6 characters.' });
    }

    // Check if email is already registered
    const existingStudent = await Student.findOne({ email: email.toLowerCase() });
    if (existingStudent) {
      return res.status(409).json({ message: 'Email is already registered.' });
    }

    // Create new student (password hashed by pre-save hook in model)
    const student = await Student.create({
      name,
      email,
      contactNumber,
      gender,
      password,
    });

    console.log(`[Register] New student registered: ${student.email}`);

    return res.status(201).json({
      message: 'Registration successful! Please login.',
      studentId: student._id,
    });
  } catch (error) {
    console.error('[Register] Error:', error.message);
    return res.status(500).json({ message: 'Server error. Please try again.' });
  }
});

/**
 * @route   POST /api/auth/login
 * @desc    Authenticate student and return JWT token
 * @access  Public
 */
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    // --- Validation ---
    if (!email || !password) {
      return res.status(400).json({ message: 'Email and password are required.' });
    }

    // Find student by email
    const student = await Student.findOne({ email: email.toLowerCase() });
    if (!student) {
      return res.status(401).json({ message: 'Invalid email or password.' });
    }

    // Compare entered password with hashed password
    const isMatch = await student.comparePassword(password);
    if (!isMatch) {
      return res.status(401).json({ message: 'Invalid email or password.' });
    }

    // Generate JWT token
    const token = generateToken(student._id);

    console.log(`[Login] Student logged in: ${student.email}`);

    return res.status(200).json({
      token,
      student: {
        id: student._id,
        name: student.name,
        email: student.email,
      },
    });
  } catch (error) {
    console.error('[Login] Error:', error.message);
    return res.status(500).json({ message: 'Server error. Please try again.' });
  }
});

/**
 * @route   GET /api/auth/profile
 * @desc    Get logged-in student profile (protected route example)
 * @access  Private (requires JWT)
 */
router.get('/profile', protect, async (req, res) => {
  try {
    return res.status(200).json({
      id: req.student._id,
      name: req.student.name,
      email: req.student.email,
      contactNumber: req.student.contactNumber,
      gender: req.student.gender,
    });
  } catch (error) {
    console.error('[Profile] Error:', error.message);
    return res.status(500).json({ message: 'Server error.' });
  }
});

module.exports = router;
