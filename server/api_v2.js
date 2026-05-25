import express from 'express';
import fs from 'fs/promises';
import path from 'path';
import { fileURLToPath } from 'url';
import { v4 as uuidv4 } from 'uuid';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const router = express.Router();
const DATA_DIR = path.join(__dirname, 'data');

// Utility to read JSON
const readData = async (filename) => {
  try {
    const data = await fs.readFile(path.join(DATA_DIR, filename), 'utf8');
    return JSON.parse(data);
  } catch (error) {
    if (error.code === 'ENOENT') return [];
    throw error;
  }
};

// Utility to write JSON
const writeData = async (filename, data) => {
  await fs.writeFile(path.join(DATA_DIR, filename), JSON.stringify(data, null, 2), 'utf8');
};

// --- GET Routes ---
router.get('/newsletters', async (req, res) => {
  try {
    const data = await readData('newsletters.json');
    res.json(data);
  } catch (error) {
    res.status(500).json({ error: 'Failed to read newsletters' });
  }
});

router.get('/resources', async (req, res) => {
  try {
    const data = await readData('resources.json');
    res.json(data);
  } catch (error) {
    res.status(500).json({ error: 'Failed to read resources' });
  }
});

router.get('/users', async (req, res) => {
  try {
    const data = await readData('users.json');
    res.json(data);
  } catch (error) {
    res.status(500).json({ error: 'Failed to read users' });
  }
});

// --- POST Routes (Admin) ---
router.post('/admin/newsletters', async (req, res) => {
  try {
    const data = await readData('newsletters.json');
    const newIssue = { id: `nsl_${uuidv4()}`, ...req.body };
    data.unshift(newIssue); // add to top
    await writeData('newsletters.json', data);
    res.status(201).json(newIssue);
  } catch (error) {
    res.status(500).json({ error: 'Failed to save newsletter' });
  }
});

export default router;
