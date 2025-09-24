import express from 'express';
import { Pool } from 'pg';
import { v4 as uuidv4 } from 'uuid';
import dotenv from 'dotenv';

dotenv.config();
const app = express();
const port = process.env.PORT || 3000;

const pool = new Pool({
    user: process.env.DB_USER,
    host: process.env.DB_HOST,
    database: process.env.DB_NAME,
    password: process.env.DB_PASSWORD,
    port: process.env.DB_PORT
});

app.use(express.json());

// Route to generate and store UID
app.post('/generate-uid', async (req, res) => {
    const uid = uuidv4();
    try {
        await pool.query('INSERT INTO uids(uid) VALUES($1)', [uid]);
        res.json({ success: true, uid });
    } catch (err) {
        console.error(err);
        res.status(500).json({ success: false, message: 'Database error' });
    }
});

// Route to get all stored UIDs
app.get('/uids', async (req, res) => {
    try {
        const result = await pool.query('SELECT * FROM uids ORDER BY id DESC');
        res.json(result.rows);
    } catch (err) {
        console.error(err);
        res.status(500).json({ success: false, message: 'Database error' });
    }
});

app.listen(port, () => {
    console.log(`UID app running at http://localhost:${port}`);
});
