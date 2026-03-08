const questionService = require('../services/questionService');

const addQuestion = async (req, res) => {
    try {
        const { survey_id, question_type_name, config, order_index } = req.body;
        const question = await questionService.addQuestionToSurvey(survey_id, question_type_name, config, order_index);
        res.status(201).json(question);
    } catch (err) {
        console.error(err);
        let status = 500;
        if (err.message === 'Forbidden') status = 403;
        if (err.message === 'Invalid question type' || err.message === 'Missing required question fields') status = 400;
        res.status(status).json({ error: err.message || 'Failed to create question' });
    }
};

const getQuestions = async (req, res) => {
    try {
        const { survey_id } = req.params;
        const questions = await questionService.getQuestionsForSurvey(survey_id);
        res.json(questions);
    } catch (err) {
        console.error(err);
        const status = err.message === 'Forbidden' ? 403 : 500;
        res.status(status).json({ error: err.message || 'Failed to fetch questions' });
    }
};

module.exports = {
    addQuestion,
    getQuestions
};
