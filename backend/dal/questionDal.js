const db = require('../db');

const getQuestionTypeByName = async (name) => {
    const typeRes = await db.query(`SELECT id FROM question_types WHERE name = $1`, [name]);
    return typeRes.rows.length ? typeRes.rows[0] : null;
};

const createQuestion = async (survey_id, typeId, config, order_index) => {
    const result = await db.query(
        `INSERT INTO questions (survey_id, question_type_id, config, order_index) 
         VALUES ($1, $2, $3, $4) RETURNING *`,
        [survey_id, typeId, config || {}, order_index]
    );
    return result.rows[0];
};

const getQuestionsBySurveyId = async (survey_id) => {
    const result = await db.query(
        `SELECT q.*, qt.name as type_name
         FROM questions q 
         JOIN question_types qt ON q.question_type_id = qt.id
         WHERE q.survey_id = $1 
         ORDER BY q.order_index ASC`,
        [survey_id]
    );
    return result.rows;
};

module.exports = {
    getQuestionTypeByName,
    createQuestion,
    getQuestionsBySurveyId
};
