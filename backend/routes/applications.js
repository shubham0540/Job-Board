const express = require('express');
const { body, validationResult } = require('express-validator');
const Application = require('../models/Application');
const Job = require('../models/Job');
const { auth, authorize } = require('../middleware/auth');

const router = express.Router();

// @route   POST /api/applications
// @desc    Apply for a job
// @access  Private (Employees only)
router.post('/', [
  auth,
  authorize('employee'),
  body('jobId').isMongoId().withMessage('Valid job ID is required'),
  body('coverLetter').isLength({ min: 50 }).withMessage('Cover letter must be at least 50 characters'),
  body('resume').optional().isString().withMessage('Resume must be a string')
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { jobId, coverLetter, resume, additionalDocuments } = req.body;

    // Check if job exists and is active
    const job = await Job.findById(jobId).populate('company');
    if (!job) {
      return res.status(404).json({ message: 'Job not found' });
    }

    if (job.status !== 'active') {
      return res.status(400).json({ message: 'This job is not accepting applications' });
    }

    // Check if user already applied
    const existingApplication = await Application.findOne({
      job: jobId,
      applicant: req.user._id
    });

    if (existingApplication) {
      return res.status(400).json({ message: 'You have already applied for this job' });
    }

    // Validate resume data if provided
    let resumeData = '';
    if (resume && typeof resume === 'string') {
      // Check if it's a valid base64 data URL
      if (resume.startsWith('data:')) {
        resumeData = resume;
      } else {
        return res.status(400).json({ message: 'Invalid resume format. Please upload a valid file.' });
      }
    }

    // Create application
    const application = new Application({
      job: jobId,
      applicant: req.user._id,
      employer: job.employer,
      company: job.company?._id,
      coverLetter,
      resume: resumeData,
      additionalDocuments: additionalDocuments || []
    });

    try {
      await application.save();
    } catch (e) {
      if (e && e.code === 11000) {
        return res.status(400).json({ message: 'You have already applied for this job' });
      }
      throw e;
    }

    // Add application to job
    job.applications.push({
      applicant: req.user._id,
      appliedAt: new Date(),
      status: 'pending',
      coverLetter,
      resume: resumeData
    });
    await job.save();

    const populatedApplication = await Application.findById(application._id)
      .populate('job', 'title company')
      .populate('applicant', 'firstName lastName profilePicture')
      .populate('company', 'name logo');

    res.status(201).json(populatedApplication);
  } catch (error) {
    console.error('Apply for job error:', error);
    const message = error?.message || 'Server error';
    res.status(500).json({ message });
  }
});

// @route   GET /api/applications/my-applications
// @desc    Get current user's applications
// @access  Private (Employees only)
router.get('/my-applications', [auth, authorize('employee')], async (req, res) => {
  try {
    const applications = await Application.find({ applicant: req.user._id })
      .populate('job', 'title company location type salary')
      .populate('company', 'name logo industry')
      .sort({ appliedAt: -1 });

    res.json(applications);
  } catch (error) {
    console.error('Get my applications error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   GET /api/applications/job/:jobId
// @desc    Get applications for a specific job (employer only)
// @access  Private (Employers only)
router.get('/job/:jobId', [auth, authorize('employer')], async (req, res) => {
  try {
    const { jobId } = req.params;

    // Verify the job belongs to the current employer
    const job = await Job.findById(jobId);
    if (!job) {
      return res.status(404).json({ message: 'Job not found' });
    }

    if (job.employer.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized to view applications for this job' });
    }

    const applications = await Application.find({ job: jobId })
      .populate('applicant', 'firstName lastName email phone profilePicture skills experience education')
      .populate('job', 'title')
      .sort({ appliedAt: -1 });

    res.json(applications);
  } catch (error) {
    console.error('Get job applications error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   GET /api/applications/employer/all
// @desc    Get all applications for an employer across all their jobs
// @access  Private (Employers only)
router.get('/employer/all', [auth, authorize('employer')], async (req, res) => {
  try {
    // Get all jobs created by this employer
    const employerJobs = await Job.find({ employer: req.user._id }).select('_id');
    const jobIds = employerJobs.map(job => job._id);

    if (jobIds.length === 0) {
      return res.json([]);
    }

    // Get all applications for these jobs
    const applications = await Application.find({ job: { $in: jobIds } })
      .populate('applicant', 'firstName lastName email phone profilePicture skills experience education location')
      .populate('job', 'title company location type salary requirements')
      .populate('company', 'name logo industry')
      .sort({ appliedAt: -1 });

    res.json(applications);
  } catch (error) {
    console.error('Get employer applications error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   PUT /api/applications/:id/status
// @desc    Update application status (employer only)
// @access  Private (Employers only)
router.put('/:id/status', [
  auth,
  authorize('employer'),
  body('status').isIn(['pending', 'reviewed', 'shortlisted', 'rejected', 'hired']).withMessage('Invalid status'),
  body('feedback.message').optional().trim(),
  body('feedback.rating').optional().isInt({ min: 1, max: 5 })
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { id } = req.params;
    const { status, feedback, interview } = req.body;

    const application = await Application.findById(id).populate('job');
    if (!application) {
      return res.status(404).json({ message: 'Application not found' });
    }

    // Verify the employer owns the job
    if (application.employer.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized to update this application' });
    }

    const updateData = {
      status,
      reviewedAt: new Date(),
      reviewedBy: req.user._id,
      updatedAt: new Date()
    };

    if (feedback) {
      updateData.feedback = feedback;
    }

    if (interview) {
      updateData.interview = interview;
    }

    const updatedApplication = await Application.findByIdAndUpdate(
      id,
      updateData,
      { new: true, runValidators: true }
    ).populate('applicant', 'firstName lastName email')
     .populate('job', 'title');

    res.json(updatedApplication);
  } catch (error) {
    console.error('Update application status error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   GET /api/applications/:id
// @desc    Get application by ID
// @access  Private (Application owner or employer)
router.get('/:id', auth, async (req, res) => {
  try {
    const application = await Application.findById(req.params.id)
      .populate('job', 'title company location type salary requirements')
      .populate('applicant', 'firstName lastName email phone profilePicture skills experience education')
      .populate('company', 'name logo industry')
      .populate('employer', 'firstName lastName');

    if (!application) {
      return res.status(404).json({ message: 'Application not found' });
    }

    // Check if user is authorized to view this application
    const isOwner = application.applicant._id.toString() === req.user._id.toString();
    const isEmployer = application.employer._id.toString() === req.user._id.toString();

    if (!isOwner && !isEmployer) {
      return res.status(403).json({ message: 'Not authorized to view this application' });
    }

    res.json(application);
  } catch (error) {
    console.error('Get application error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   DELETE /api/applications/:id
// @desc    Withdraw application (employee only)
// @access  Private (Application owner only)
router.delete('/:id', [auth, authorize('employee')], async (req, res) => {
  try {
    const application = await Application.findById(req.params.id);
    if (!application) {
      return res.status(404).json({ message: 'Application not found' });
    }

    // Check if user owns this application
    if (application.applicant.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized to withdraw this application' });
    }

    // Remove application from job
    await Job.findByIdAndUpdate(application.job, {
      $pull: { applications: { applicant: req.user._id } }
    });

    // Delete application
    await Application.findByIdAndDelete(req.params.id);

    res.json({ message: 'Application withdrawn successfully' });
  } catch (error) {
    console.error('Withdraw application error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
