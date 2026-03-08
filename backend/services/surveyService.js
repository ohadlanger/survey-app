const surveyDal = require('../dal/surveyDal');
const questionDal = require('../dal/questionDal');

const createSurvey = async (title, description) => {
    if (!title) throw new Error('Title is required');
    return await surveyDal.createSurvey(title, description);
};

const getSurveys = async () => {
    return await surveyDal.getSurveysByUser();
};

const getSurveyById = async (id) => {
    if (!id) throw new Error('Survey ID is required');
    const survey = await surveyDal.getSurveyById(id);
    if (!survey) throw new Error('Survey not found');
    return survey;
};

const getSurveyBySlug = async (slug) => {
    if (!slug) throw new Error('Survey slug is required');
    const survey = await surveyDal.getSurveyBySlug(slug);
    if (!survey) throw new Error('Survey not found or inactive');

    // Fetch attached questions
    const questions = await questionDal.getQuestionsBySurveyId(survey.id);
    return { ...survey, questions };
};

module.exports = {
    createSurvey,
    getSurveys,
    getSurveyById,
    getSurveyBySlug
};
