const express = require('express');
const { body, validationResult } = require('express-validator');
const Company = require('../models/Company');
const User = require('../models/User');
const { auth, authorize } = require('../middleware/auth');

const router = express.Router();

// @route   POST /api/companies
// @desc    Create a new company
// @access  Private (Employers only)
router.post('/', [
  auth,
  authorize('employer'),
  body('name').trim().isLength({ min: 2 }).withMessage('Company name must be at least 2 characters'),
  body('description').isLength({ min: 20 }).withMessage('Company description must be at least 20 characters'),
  body('industry').trim().notEmpty().withMessage('Industry is required'),
  body('website').optional().isURL().withMessage('Please provide a valid website URL'),
  body('location.city').notEmpty().withMessage('City is required'),
  body('location.country').notEmpty().withMessage('Country is required'),
  body('size').isIn(['1-10', '11-50', '51-200', '201-500', '501-1000', '1000+']).withMessage('Invalid company size')
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    // Check if user already has a company
    if (req.user.company) {
      return res.status(400).json({ message: 'User already has a company' });
    }

    const companyData = {
      ...req.body,
      contact: {
        email: req.user.email,
        phone: req.user.phone
      }
    };

    const company = new Company(companyData);
    await company.save();

    // Update user with company reference
    await User.findByIdAndUpdate(req.user._id, { company: company._id });

    const populatedCompany = await Company.findById(company._id);
    res.status(201).json(populatedCompany);
  } catch (error) {
    console.error('Create company error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   GET /api/companies/:id
// @desc    Get company by ID
// @access  Public
router.get('/:id', async (req, res) => {
  try {
    const company = await Company.findById(req.params.id);
    
    if (!company) {
      return res.status(404).json({ message: 'Company not found' });
    }

    res.json(company);
  } catch (error) {
    console.error('Get company error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   PUT /api/companies/:id
// @desc    Update company profile
// @access  Private (Company owner only)
router.put('/:id', [
  auth,
  authorize('employer'),
  body('name').optional().trim().isLength({ min: 2 }),
  body('description').optional().isLength({ min: 20 }),
  body('website').optional().isURL()
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const company = await Company.findById(req.params.id);
    if (!company) {
      return res.status(404).json({ message: 'Company not found' });
    }

    // Check if user owns this company
    if (req.user.company.toString() !== req.params.id) {
      return res.status(403).json({ message: 'Not authorized to update this company' });
    }

    const updatedCompany = await Company.findByIdAndUpdate(
      req.params.id,
      { ...req.body, updatedAt: Date.now() },
      { new: true, runValidators: true }
    );

    res.json(updatedCompany);
  } catch (error) {
    console.error('Update company error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   GET /api/companies/search
// @desc    Search companies by industry, location, size
// @access  Public
router.get('/search', async (req, res) => {
  try {
    const {
      industry,
      location,
      size,
      page = 1,
      limit = 10
    } = req.query;

    const skip = (page - 1) * limit;
    const filter = {};

    if (industry) {
      filter.industry = { $regex: industry, $options: 'i' };
    }

    if (location) {
      filter['location.city'] = { $regex: location, $options: 'i' };
    }

    if (size) {
      filter.size = size;
    }

    const companies = await Company.find(filter)
      .select('name logo industry location size description')
      .sort({ name: 1 })
      .skip(skip)
      .limit(parseInt(limit));

    const total = await Company.countDocuments(filter);

    res.json({
      companies,
      pagination: {
        current: parseInt(page),
        total: Math.ceil(total / limit),
        hasNext: page * limit < total,
        hasPrev: page > 1
      }
    });
  } catch (error) {
    console.error('Search companies error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   GET /api/companies/my-company
// @desc    Get current user's company
// @access  Private (Employers only)
router.get('/my-company', [auth, authorize('employer')], async (req, res) => {
  try {
    if (!req.user.company) {
      return res.status(404).json({ message: 'No company found for this user' });
    }

    const company = await Company.findById(req.user.company);
    res.json(company);
  } catch (error) {
    console.error('Get my company error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
