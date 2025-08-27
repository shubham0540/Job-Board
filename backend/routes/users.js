const express = require('express');
const { body, validationResult, query } = require('express-validator');
const User = require('../models/User');
const { auth, authorize } = require('../middleware/auth');

const router = express.Router();

// @route   GET /api/users/search
// @desc    Search for users (employees) by skills, location, etc.
// @access  Public
router.get('/search', [
  query('skills').optional().trim(),
  query('location').optional().trim(),
  query('experience').optional().isInt({ min: 0 }),
  query('page').optional().isInt({ min: 1 }),
  query('limit').optional().isInt({ min: 1, max: 50 })
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const {
      skills,
      location,
      experience,
      page = 1,
      limit = 10
    } = req.query;

    const skip = (page - 1) * limit;
    const filter = { userType: 'employee' };

    // Skills filter
    if (skills) {
      const skillsArray = skills.split(',').map(skill => skill.trim());
      filter.skills = { $in: skillsArray };
    }

    // Location filter
    if (location) {
      filter['location.city'] = { $regex: location, $options: 'i' };
    }

    // Experience filter
    if (experience) {
      filter['experience.years'] = { $gte: parseInt(experience) };
    }

    const users = await User.find(filter)
      .select('firstName lastName skills experience location profilePicture')
      .sort({ 'experience.years': -1 })
      .skip(skip)
      .limit(parseInt(limit));

    const total = await User.countDocuments(filter);

    res.json({
      users,
      pagination: {
        current: parseInt(page),
        total: Math.ceil(total / limit),
        hasNext: page * limit < total,
        hasPrev: page > 1
      }
    });
  } catch (error) {
    console.error('Search users error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   GET /api/users/:id
// @desc    Get user profile by ID
// @access  Public
router.get('/:id', async (req, res) => {
  try {
    const user = await User.findById(req.params.id)
      .select('-password')
      .populate('company', 'name logo industry');

    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    res.json(user);
  } catch (error) {
    console.error('Get user error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   PUT /api/users/profile
// @desc    Update user profile
// @access  Private
router.put('/profile', [
  auth,
  body('firstName').optional().trim().isLength({ min: 2 }),
  body('lastName').optional().trim().isLength({ min: 2 }),
  body('phone').optional().trim(),
  body('location.city').optional().trim(),
  body('location.state').optional().trim(),
  body('location.country').optional().trim()
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const updates = req.body;
    delete updates.password;
    delete updates.email;
    delete updates.userType;

    const user = await User.findByIdAndUpdate(
      req.user._id,
      { ...updates, updatedAt: Date.now() },
      { new: true, runValidators: true }
    ).select('-password');

    res.json(user);
  } catch (error) {
    console.error('Update profile error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   PUT /api/users/skills
// @desc    Update user skills (employees only)
// @access  Private (Employees only)
router.put('/skills', [
  auth,
  authorize('employee'),
  body('skills').isArray().withMessage('Skills must be an array'),
  body('skills.*').trim().isLength({ min: 2 }).withMessage('Each skill must be at least 2 characters')
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { skills } = req.body;

    const user = await User.findByIdAndUpdate(
      req.user._id,
      { skills, updatedAt: Date.now() },
      { new: true, runValidators: true }
    ).select('-password');

    res.json(user);
  } catch (error) {
    console.error('Update skills error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   PUT /api/users/experience
// @desc    Update user experience (employees only)
// @access  Private (Employees only)
router.put('/experience', [
  auth,
  authorize('employee'),
  body('experience.years').isInt({ min: 0 }).withMessage('Years of experience must be a positive number'),
  body('experience.description').isLength({ min: 10 }).withMessage('Experience description must be at least 10 characters')
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { experience } = req.body;

    const user = await User.findByIdAndUpdate(
      req.user._id,
      { experience, updatedAt: Date.now() },
      { new: true, runValidators: true }
    ).select('-password');

    res.json(user);
  } catch (error) {
    console.error('Update experience error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   PUT /api/users/education
// @desc    Update user education (employees only)
// @access  Private (Employees only)
router.put('/education', [
  auth,
  authorize('employee'),
  body('education').isArray().withMessage('Education must be an array'),
  body('education.*.degree').trim().notEmpty().withMessage('Degree is required'),
  body('education.*.institution').trim().notEmpty().withMessage('Institution is required'),
  body('education.*.year').isInt({ min: 1900, max: new Date().getFullYear() }).withMessage('Invalid year')
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { education } = req.body;

    const user = await User.findByIdAndUpdate(
      req.user._id,
      { education, updatedAt: Date.now() },
      { new: true, runValidators: true }
    ).select('-password');

    res.json(user);
  } catch (error) {
    console.error('Update education error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
