const express = require('express');
const { body, validationResult, query } = require('express-validator');
const Job = require('../models/Job');
const { auth, authorize } = require('../middleware/auth');

const router = express.Router();

// @route   POST /api/jobs
// @desc    Create a new job posting
// @access  Private (Employers only)
router.post('/', [
  auth,
  authorize('employer'),
  body('title').trim().isLength({ min: 3 }).withMessage('Job title must be at least 3 characters'),
  body('description').isLength({ min: 20 }).withMessage('Job description must be at least 20 characters'),
  body('type').isIn(['full-time', 'part-time', 'contract', 'internship', 'freelance']).withMessage('Invalid job type'),
  body('location.city').notEmpty().withMessage('City is required'),
  body('location.country').notEmpty().withMessage('Country is required')
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    // Check if user has a company profile
    if (!req.user.company) {
      return res.status(400).json({ 
        message: 'Company profile required. Please create a company profile first.' 
      });
    }

    const jobData = {
      ...req.body,
      employer: req.user._id,
      company: req.user.company
    };

    const job = new Job(jobData);
    await job.save();

    const populatedJob = await Job.findById(job._id)
      .populate('company', 'name logo industry')
      .populate('employer', 'firstName lastName');

    res.status(201).json(populatedJob);
  } catch (error) {
    console.error('Create job error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   GET /api/jobs
// @desc    Get all jobs with filters
// @access  Public
router.get('/', [
  query('page').optional().isInt({ min: 1 }).withMessage('Page must be a positive integer'),
  query('limit').optional().isInt({ min: 1, max: 100 }).withMessage('Limit must be between 1 and 100'),
  query('search').optional().trim(),
  query('location').optional().trim(),
  query('type').optional().isIn(['full-time', 'part-time', 'contract', 'internship', 'freelance']),
  query('remote').optional().isBoolean()
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const {
      page = 1,
      limit = 10,
      search,
      location,
      type,
      remote,
      industry,
      experience
    } = req.query;

    const skip = (page - 1) * limit;
    const filter = { status: 'active' };

    // Search filter
    if (search) {
      filter.$text = { $search: search };
    }

    // Location filter
    if (location) {
      filter['location.city'] = { $regex: location, $options: 'i' };
    }

    // Job type filter
    if (type) {
      filter.type = type;
    }

    // Remote work filter
    if (remote === 'true') {
      filter['location.type'] = 'remote';
    }

    // Industry filter
    if (industry) {
      filter['company.industry'] = { $regex: industry, $options: 'i' };
    }

    // Experience filter
    if (experience) {
      const expNum = parseInt(experience);
      if (!isNaN(expNum)) {
        filter['requirements.experience.min'] = { $lte: expNum };
        filter['requirements.experience.max'] = { $gte: expNum };
      }
    }

    const jobs = await Job.find(filter)
      .populate('company', 'name logo industry location')
      .populate('employer', 'firstName lastName')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(parseInt(limit));

    const total = await Job.countDocuments(filter);

    res.json({
      jobs,
      pagination: {
        current: parseInt(page),
        total: Math.ceil(total / limit),
        hasNext: page * limit < total,
        hasPrev: page > 1
      }
    });
  } catch (error) {
    console.error('Get jobs error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   GET /api/jobs/:id
// @desc    Get job by ID
// @access  Public
router.get('/:id', async (req, res) => {
  try {
    const job = await Job.findById(req.params.id)
      .populate('company', 'name logo industry description location website')
      .populate('employer', 'firstName lastName')
      .populate('applications.applicant', 'firstName lastName profilePicture');

    if (!job) {
      return res.status(404).json({ message: 'Job not found' });
    }

    res.json(job);
  } catch (error) {
    console.error('Get job error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   PUT /api/jobs/:id
// @desc    Update job posting
// @access  Private (Job owner only)
router.put('/:id', [
  auth,
  authorize('employer'),
  body('title').optional().trim().isLength({ min: 3 }),
  body('description').optional().isLength({ min: 20 })
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const job = await Job.findById(req.params.id);
    if (!job) {
      return res.status(404).json({ message: 'Job not found' });
    }

    // Check if user owns this job
    if (job.employer.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized to update this job' });
    }

    const updatedJob = await Job.findByIdAndUpdate(
      req.params.id,
      { ...req.body, updatedAt: Date.now() },
      { new: true, runValidators: true }
    ).populate('company', 'name logo industry');

    res.json(updatedJob);
  } catch (error) {
    console.error('Update job error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   DELETE /api/jobs/:id
// @desc    Delete job posting
// @access  Private (Job owner only)
router.delete('/:id', [auth, authorize('employer')], async (req, res) => {
  try {
    const job = await Job.findById(req.params.id);
    if (!job) {
      return res.status(404).json({ message: 'Job not found' });
    }

    // Check if user owns this job
    if (job.employer.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized to delete this job' });
    }

    await Job.findByIdAndDelete(req.params.id);
    res.json({ message: 'Job deleted successfully' });
  } catch (error) {
    console.error('Delete job error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   GET /api/jobs/employer/my-jobs
// @desc    Get jobs posted by current employer
// @access  Private (Employers only)
router.get('/employer/my-jobs', [auth, authorize('employer')], async (req, res) => {
  try {
    const jobs = await Job.find({ employer: req.user._id })
      .populate('company', 'name logo')
      .sort({ createdAt: -1 });

    res.json(jobs);
  } catch (error) {
    console.error('Get employer jobs error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
