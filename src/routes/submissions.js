const express = require('express');
const router = express.Router();
const {
  submitCode,
  getSubmissionResult,
  getSubmissionByToken,
  submitBatch,
  getAllSubmissions,
  deleteSubmission
} = require('../controllers/submissionController');
const {
  validateSubmission,
  validateBatchSubmission,
  validateSubmissionToken
} = require('../middleware/validation');

/**
 * @route   POST /api/submissions
 * @desc    Submit code for execution
 * @access  Public
 */
router.post('/', validateSubmission, submitCode);

/**
 * @route   POST /api/submissions/batch
 * @desc    Submit multiple codes for batch execution
 * @access  Public
 */
router.post('/batch', validateBatchSubmission, submitBatch);

/**
 * @route   GET /api/submissions
 * @desc    Get all submissions (paginated)
 * @access  Public
 * @query   page - Page number (default: 1)
 * @query   limit - Items per page (default: 10)
 */
router.get('/', getAllSubmissions);

/**
 * @route   GET /api/submissions/:id
 * @desc    Get submission result by submission ID
 * @access  Public
 */
router.get('/:id', getSubmissionResult);

/**
 * @route   GET /api/submissions/token/:token
 * @desc    Get submission result by Judge0 token
 * @access  Public
 */
router.get('/token/:token', validateSubmissionToken, getSubmissionByToken);

/**
 * @route   DELETE /api/submissions/:id
 * @desc    Delete a submission
 * @access  Public
 */
router.delete('/:id', deleteSubmission);

module.exports = router;
