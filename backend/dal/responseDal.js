const db = require('../db');

const saveSurveyResponse = async (survey_id, respondent_hash, answers) => {
    // answers is an array of { question_id, value }
    const client = await db.pool.connect();

    try {
        await client.query('BEGIN');

        // 1. Create response entry
        const resQuery = `
            INSERT INTO responses (survey_id, respondent_hash) 
            VALUES ($1, $2) RETURNING id
        `;
        const resResult = await client.query(resQuery, [survey_id, respondent_hash]);
        const responseId = resResult.rows[0].id;

        // 2. Insert answers
        const ansPromises = answers.map(ans => {
            return client.query(
                `INSERT INTO answers (response_id, question_id, value) VALUES ($1, $2, $3)`,
                [responseId, ans.question_id, JSON.stringify(ans.value)]
            );
        });

        await Promise.all(ansPromises);

        await client.query('COMMIT');
        return { success: true, response_id: responseId };
    } catch (err) {
        await client.query('ROLLBACK');
        throw err;
    } finally {
        client.release();
    }
};

module.exports = {
    saveSurveyResponse
};
