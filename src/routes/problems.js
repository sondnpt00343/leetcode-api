const express = require('express');
const router = express.Router();
const {
  getAllProblems,
  getProblemById,
  createProblem,
  updateProblem,
  deleteProblem,
  getProblemStats
} = require('../controllers/problemController');
const {
  validateProblem,
  validateProblemId
} = require('../middleware/validation');

/**
 * @route   GET /api/problems/stats
 * @desc    Get problem statistics
 * @access  Public
 */
router.get('/stats', getProblemStats);

/**
 * @route   GET /api/problems
 * @desc    Get all problems with optional filters
 * @access  Public
 * @query   page - Page number (default: 1)
 * @query   limit - Items per page (default: 10)
 * @query   difficulty - Filter by difficulty (Easy, Medium, Hard)
 * @query   category - Filter by category
 * @query   search - Search in title and description
 */
router.get('/', getAllProblems);

/**
 * @route   POST /api/problems
 * @desc    Create a new problem
 * @access  Public
 */
router.post('/', validateProblem, createProblem);

/**
 * @route   GET /api/problems/:id
 * @desc    Get problem by ID
 * @access  Public
 */
router.get('/:id', validateProblemId, getProblemById);

/**
 * @route   PUT /api/problems/:id
 * @desc    Update problem by ID
 * @access  Public
 */
router.put('/:id', validateProblemId, validateProblem, updateProblem);

/**
 * @route   DELETE /api/problems/:id
 * @desc    Delete problem by ID
 * @access  Public
 */
router.delete('/:id', validateProblemId, deleteProblem);

module.exports = router;
