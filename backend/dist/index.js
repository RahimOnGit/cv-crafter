import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import multer from 'multer';
import { fileURLToPath } from 'url';
import { dirname } from 'path';
const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
import { generatePdf } from './pdfGenerator.js';
dotenv.config();
const app = express();
app.use(cors());
app.use(express.json());
import path from 'path';
import sqlite3 from 'sqlite3';
import { open } from 'sqlite';
// Initialize SQLite DB for drafts
const dbFile = path.resolve(__dirname, '../drafts.sqlite');
let db;
(async () => {
    try {
        // Open DB connection
        db = await open({ filename: dbFile, driver: sqlite3.Database });
        await db.exec('CREATE TABLE IF NOT EXISTS drafts (id TEXT PRIMARY KEY, data TEXT NOT NULL)');
    }
    catch (e) {
        console.error('Failed to init DB', e);
    }
})();
const upload = multer({ dest: 'uploads/' });
app.post('/api/save-draft', async (req, res) => {
    try {
        const cvData = req.body;
        const id = Date.now().toString();
        await db.run('INSERT INTO drafts (id, data) VALUES (?, ?)', id, JSON.stringify(cvData));
        res.json({ id, message: 'Draft saved' });
    }
    catch (e) {
        console.error(e);
        res.status(500).json({ error: 'Failed to save draft' });
    }
});
// Retrieve saved draft
app.get('/api/draft/:id', async (req, res) => {
    try {
        const row = await db.get('SELECT data FROM drafts WHERE id = ?', req.params.id);
        if (!row)
            throw new Error('Not found');
        res.json(JSON.parse(row.data));
    }
    catch (e) {
        console.error(e);
        res.status(404).json({ error: 'Draft not found' });
    }
});
// JSON endpoint for PDF generation (no file upload)
app.post('/api/export-pdf', async (req, res) => {
    try {
        const cvData = req.body; // Expect JSON CV data
        const pdfBuffer = await generatePdf(cvData);
        res.setHeader('Content-Type', 'application/pdf');
        res.send(pdfBuffer);
    }
    catch (err) {
        console.error(err);
        res.status(500).json({ error: 'PDF generation failed' });
    }
});
// Endpoint to save a draft (JSON)
app.post('/api/generate-pdf', upload.single('profilePic'), async (req, res) => {
    try {
        const cvData = req.body; // Expect JSON CV data
        const pdfBuffer = await generatePdf(cvData, req.file?.path);
        res.setHeader('Content-Type', 'application/pdf');
        res.send(pdfBuffer);
    }
    catch (err) {
        console.error(err);
        res.status(500).json({ error: 'PDF generation failed' });
    }
});
const PORT = process.env.PORT || 4001;
app.listen(PORT, () => console.log(`Backend listening on port ${PORT}`));
//# sourceMappingURL=index.js.map