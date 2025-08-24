const express = require('express');
const router = express.Router();
const {
  getLanguages,
  getSystemInfo,
  getLanguageById
} = require('../controllers/languageController');

/**
 * @route   GET /api/languages
 * @desc    Get all supported programming languages
 * @access  Public
 */
router.get('/', getLanguages);

/**
 * @route   GET /api/languages/system-info
 * @desc    Get Judge0 system information
 * @access  Public
 */
router.get('/system-info', getSystemInfo);

/**
 * @route   GET /api/languages/:id
 * @desc    Get language by ID
 * @access  Public
 */
router.get('/:id', getLanguageById);

module.exports = router;
