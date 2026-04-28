import { Router } from 'express';
import multer from 'multer';
import axios from 'axios';
import db from './db';
import path from 'path';
import fs from 'fs';

const router = Router();

// Ensure uploads directory exists
const uploadsDir = path.join(__dirname, '../uploads');
if (!fs.existsSync(uploadsDir)) {
  fs.mkdirSync(uploadsDir, { recursive: true });
}

// Multer setup for image uploads
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, uploadsDir);
  },
  filename: function (req, file, cb) {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1e9);
    cb(null, uniqueSuffix + '-' + file.originalname);
  }
});
const upload = multer({ storage: storage });

// 1. Search + Store Articles
router.get('/search', async (req, res) => {
  const query = req.query.query as string;
  if (!query) {
    res.status(400).json({ error: 'Query parameter is required' });
    return;
  }

  try {
    const response = await axios.get(`https://hn.algolia.com/api/v1/search?query=${encodeURIComponent(query)}`);
    const hits = response.data.hits;
    const fetched_at = new Date().toISOString();

    const insertStmt = db.prepare(`
      INSERT OR IGNORE INTO articles (object_id, title, url, author, points, num_comments, created_at, fetched_keyword, fetched_at)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);

    db.transaction(() => {
      for (const hit of hits) {
        insertStmt.run(
          hit.objectID,
          hit.title || hit.story_title,
          hit.url || hit.story_url,
          hit.author,
          hit.points || 0,
          hit.num_comments || 0,
          hit.created_at,
          query,
          fetched_at
        );
      }
    })();

    // Fetch the newly stored or existing ones for this query to return
    const results = db.prepare(`SELECT * FROM articles WHERE fetched_keyword = ? ORDER BY fetched_at DESC`).all(query);
    
    res.json(results);
  } catch (error) {
    console.error('Error fetching HackerNews:', error);
    res.status(500).json({ error: 'Failed to fetch from HackerNews' });
  }
});

// 2. Get Stored Articles
router.get('/articles', (req, res) => {
  const search = req.query.search as string;

  try {
    let results;
    if (search) {
      const searchParam = `%${search}%`;
      results = db.prepare(`
        SELECT * FROM articles 
        WHERE title LIKE ? OR author LIKE ?
        ORDER BY id DESC
      `).all(searchParam, searchParam);
    } else {
      results = db.prepare(`SELECT * FROM articles ORDER BY id DESC`).all();
    }
    res.json(results);
  } catch (error) {
    console.error('Error fetching articles:', error);
    res.status(500).json({ error: 'Failed to fetch articles' });
  }
});

// 3. Upload Image
router.post('/images', upload.single('file'), (req, res) => {
  const { title, source, tags } = req.body;
  const file = req.file;

  if (!file) {
    res.status(400).json({ error: 'No file uploaded' });
    return;
  }

  const file_path = `/uploads/${file.filename}`;
  const uploaded_at = new Date().toISOString();

  try {
    const insertStmt = db.prepare(`
      INSERT INTO images (title, source, tags, file_path, uploaded_at)
      VALUES (?, ?, ?, ?, ?)
    `);
    
    const info = insertStmt.run(title, source, tags, file_path, uploaded_at);
    
    const newImage = db.prepare(`SELECT * FROM images WHERE id = ?`).get(info.lastInsertRowid);
    res.status(201).json(newImage);
  } catch (error) {
    console.error('Error saving image metadata:', error);
    res.status(500).json({ error: 'Failed to save image data' });
  }
});

// 4. Get Images
router.get('/images', (req, res) => {
  try {
    const results = db.prepare(`SELECT * FROM images ORDER BY id DESC`).all();
    res.json(results);
  } catch (error) {
    console.error('Error fetching images:', error);
    res.status(500).json({ error: 'Failed to fetch images' });
  }
});

export default router;
