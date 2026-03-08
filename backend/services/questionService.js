const questionDal = require('../dal/questionDal');
const surveyDal = require('../dal/surveyDal');

const addQuestionToSurvey = async (survey_id, question_type_name, config, order_index) => {
    if (!survey_id || !question_type_name || order_index === undefined) {
        throw new Error('Missing required question fields');
    }

    // Ensure user owns survey before operating on questions
    const isOwner = await surveyDal.isSurveyOwner(survey_id);
    if (!isOwner) throw new Error('Forbidden');

    // Lookup the question type id
    const typeObj = await questionDal.getQuestionTypeByName(question_type_name);
    if (!typeObj) throw new Error('Invalid question type');

    return await questionDal.createQuestion(survey_id, typeObj.id, config, order_index);
};

const getQuestionsForSurvey = async (survey_id) => {
    if (!survey_id) throw new Error('Survey ID is required');

    const isOwner = await surveyDal.isSurveyOwner(survey_id);
    if (!isOwner) throw new Error('Forbidden');

    return await questionDal.getQuestionsBySurveyId(survey_id);
};

module.exports = {
    addQuestionToSurvey,
    getQuestionsForSurvey
};
