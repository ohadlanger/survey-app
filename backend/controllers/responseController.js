const responseService = require('../services/responseService');

const submitResponse = async (req, res) => {
    try {
        const { survey_id, answers } = req.body;
        // Use an IP hash or header proxy info as pseudo-anonymization 
        const ipAddress = req.headers['x-forwarded-for'] || req.socket.remoteAddress || 'unknown';

        const result = await responseService.submitResponse(survey_id, answers, ipAddress);
        res.status(201).json(result);
    } catch (err) {
        console.error('Submit response error:', err);
        const status = err.message === 'Survey ID is required' || err.message === 'Answers are required' ? 400 : 500;
        res.status(status).json({ error: err.message || 'Failed to submit response' });
    }
};

module.exports = {
    submitResponse
};
