const responseDal = require('../dal/responseDal');
const surveyDal = require('../dal/surveyDal');
const crypto = require('crypto');

const submitResponse = async (survey_id, answers, ipAddress) => {
    if (!survey_id) throw new Error('Survey ID is required');
    if (!answers || !Array.isArray(answers) || answers.length === 0) {
        throw new Error('Answers are required');
    }

    // Validate survey exists and is active
    const survey = await surveyDal.getSurveyByIdPublic(survey_id);
    if (!survey) {
        throw new Error('Survey not found or inactive');
    }

    // Let's generate a basic respondent hash from IP
    const respondent_hash = crypto.createHash('sha256').update(ipAddress || 'unknown').digest('hex');

    return await responseDal.saveSurveyResponse(survey_id, respondent_hash, answers);
};

module.exports = {
    submitResponse
};
