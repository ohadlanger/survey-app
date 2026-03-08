// Example user to bypass auth for MVP
const DEV_USER_ID = '11111111-1111-1111-1111-111111111111';

// We'll run this dummy query if the user doesn't exist yet
const injectDevUser = async (db) => {
    try {
        await db.query(`
            INSERT INTO users (id, email, password_hash) 
            VALUES ($1, 'demo@surveynova.app', 'dummy_hash')
            ON CONFLICT (email) DO NOTHING;
        `, [DEV_USER_ID]);
    } catch (err) {
        console.error("Failed to inject dev user:", err);
    }
};

module.exports = { DEV_USER_ID, injectDevUser };
