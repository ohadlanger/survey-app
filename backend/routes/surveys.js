const express = require('express');
const router = express.Router();
const surveyController = require('../controllers/surveyController');

// Create a new Survey
router.post('/', surveyController.createSurvey);

// Get all Surveys for User
router.get('/', surveyController.getSurveys);

// Get Public Survey by Slug
router.get('/slug/:slug', surveyController.getSurveyBySlug);

// Get Survey by ID
router.get('/:id', surveyController.getSurveyById);

module.exports = router;
