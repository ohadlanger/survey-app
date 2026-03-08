const surveyService = require('../services/surveyService');

const createSurvey = async (req, res) => {
    try {
        const { title, description } = req.body;
        const survey = await surveyService.createSurvey(title, description);
        res.status(201).json(survey);
    } catch (err) {
        console.error(err);
        const status = err.message === 'Title is required' ? 400 : 500;
        res.status(status).json({ error: err.message || 'Failed to create survey' });
    }
};

const getSurveys = async (req, res) => {
    try {
        const surveys = await surveyService.getSurveys();
        res.json(surveys);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Failed to fetch surveys' });
    }
};

const getSurveyById = async (req, res) => {
    try {
        const { id } = req.params;
        const survey = await surveyService.getSurveyById(id);
        res.json(survey);
    } catch (err) {
        console.error(err);
        const status = err.message === 'Survey not found' ? 404 : 500;
        res.status(status).json({ error: err.message || 'Failed to fetch survey' });
    }
};

const getSurveyBySlug = async (req, res) => {
    try {
        const { slug } = req.params;
        const surveyData = await surveyService.getSurveyBySlug(slug);
        res.json(surveyData);
    } catch (err) {
        console.error(err);
        const status = err.message === 'Survey not found or inactive' ? 404 : 500;
        res.status(status).json({ error: err.message || 'Failed to fetch survey by slug' });
    }
};

module.exports = {
    createSurvey,
    getSurveys,
    getSurveyById,
    getSurveyBySlug
};
