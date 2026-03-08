const db = require('../db');
const { DEV_USER_ID } = require('../authMock');
const { v4: uuidv4 } = require('uuid');

const createSurvey = async (title, description) => {
    const slug = uuidv4().substring(0, 8);
    const result = await db.query(
        `INSERT INTO surveys (user_id, title, description, unique_slug) 
         VALUES ($1, $2, $3, $4) RETURNING *`,
        [DEV_USER_ID, title, description || '', slug]
    );
    return result.rows[0];
};

const getSurveysByUser = async () => {
    const result = await db.query(
        `SELECT * FROM surveys WHERE user_id = $1 ORDER BY created_at DESC`,
        [DEV_USER_ID]
    );
    return result.rows;
};

const getSurveyById = async (id) => {
    const result = await db.query(
        `SELECT * FROM surveys WHERE id = $1 AND user_id = $2`,
        [id, DEV_USER_ID]
    );
    return result.rows.length ? result.rows[0] : null;
};

const getSurveyByIdPublic = async (id) => {
    const result = await db.query(
        `SELECT * FROM surveys WHERE id = $1 AND is_active = TRUE`,
        [id]
    );
    return result.rows.length ? result.rows[0] : null;
};

const getSurveyBySlug = async (slug) => {
    const result = await db.query(
        `SELECT * FROM surveys WHERE unique_slug = $1 AND is_active = TRUE`,
        [slug]
    );
    return result.rows.length ? result.rows[0] : null;
};

const isSurveyOwner = async (survey_id) => {
    const result = await db.query(
        `SELECT id FROM surveys WHERE id = $1 AND user_id = $2`,
        [survey_id, DEV_USER_ID]
    );
    return result.rows.length > 0;
};

module.exports = {
    createSurvey,
    getSurveysByUser,
    getSurveyById,
    getSurveyByIdPublic,
    getSurveyBySlug,
    isSurveyOwner
};
