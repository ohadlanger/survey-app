const fs = require('fs');
const path = require('path');
const db = require('./db');
require('dotenv').config();

const initDB = async () => {
    try {
        console.log('Reading schema.sql...');
        const schemaSql = fs.readFileSync(path.join(__dirname, 'schema.sql'), 'utf-8');

        console.log('Executing schema.sql...');
        await db.query(schemaSql);
        console.log('Schema setup complete.');

        process.exit(0);
    } catch (err) {
        console.error('Failed to initialize DB schema:', err);
        process.exit(1);
    }
};

initDB();
