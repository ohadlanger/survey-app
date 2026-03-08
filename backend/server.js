const express = require('express');
const cors = require('cors');
const db = require('./db');

const app = express();
const port = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

app.get('/api/health', async (req, res) => {
    try {
        const result = await db.query('SELECT NOW()');
        res.json({ status: 'ok', db_time: result.rows[0].now });
    } catch (err) {
        console.error('Health check DB error:', err);
        res.status(500).json({ status: 'error', message: 'Database connection failed', error: err.message });
    }
});

const surveyRoutes = require('./routes/surveys');
const questionRoutes = require('./routes/questions');
const responseRoutes = require('./routes/responses');
const { injectDevUser } = require('./authMock');

app.use('/api/surveys', surveyRoutes);
app.use('/api/questions', questionRoutes);
app.use('/api/responses', responseRoutes);

app.listen(port, async () => {
    console.log(`Backend server running on http://localhost:${port}`);
    await injectDevUser(db);
    console.log('Dev user injected for MVP testing');
});
