const express = require('express');
const router = express.Router();
const questionController = require('../controllers/questionController');

// Create a new Question
router.post('/', questionController.addQuestion);

// Get all Questions for a Survey
router.get('/:survey_id', questionController.getQuestions);

module.exports = router;
