const express = require('express');
const db = require('../db/database');
const router = express.Router();

router.get('/customers/:id/notes', (req, res) => {
  const notes = db
    .prepare('SELECT * FROM notes WHERE customer_id = ? ORDER BY created_at DESC')
    .all(req.params.id);
  res.json(notes);
});

router.post('/customers/:id/notes', (req, res) => {
  const { content, type, followup_date, status } = req.body;
  if (!content) return res.status(400).json({ error: 'content is required' });

  const validTypes = ['note', 'call', 'email', 'meeting'];
  const noteType = validTypes.includes(type) ? type : 'note';
  const noteStatus = status === 'resolved' ? 'resolved' : 'open';

  const result = db
    .prepare('INSERT INTO notes (customer_id, content, type, followup_date, status) VALUES (?, ?, ?, ?, ?)')
    .run(req.params.id, content, noteType, followup_date || null, noteStatus);

  const note = db.prepare('SELECT * FROM notes WHERE id = ?').get(result.lastInsertRowid);
  res.status(201).json(note);
});

router.delete('/notes/:id', (req, res) => {
  const result = db.prepare('DELETE FROM notes WHERE id = ?').run(req.params.id);
  if (result.changes === 0) return res.status(404).json({ error: 'Note not found' });
  res.status(204).end();
});

router.patch('/notes/:id/resolve', (req, res) => {
  const result = db.prepare("UPDATE notes SET status = 'resolved' WHERE id = ?").run(req.params.id);
  if (result.changes === 0) return res.status(404).json({ error: 'Note not found' });
  const note = db.prepare('SELECT * FROM notes WHERE id = ?').get(req.params.id);
  res.json(note);
});

router.get('/customers/:id/tags', (req, res) => {
  const tags = db
    .prepare('SELECT * FROM tags WHERE customer_id = ?')
    .all(req.params.id);
  res.json(tags);
});

router.post('/customers/:id/tags', (req, res) => {
  const { label } = req.body;
  if (!label) return res.status(400).json({ error: 'label is required' });

  const existing = db
    .prepare('SELECT * FROM tags WHERE customer_id = ? AND label = ?')
    .get(req.params.id, label);
  if (existing) return res.status(409).json({ error: 'Tag already exists' });

  const result = db
    .prepare('INSERT INTO tags (customer_id, label) VALUES (?, ?)')
    .run(req.params.id, label);

  const tag = db.prepare('SELECT * FROM tags WHERE id = ?').get(result.lastInsertRowid);
  res.status(201).json(tag);
});

router.delete('/tags/:id', (req, res) => {
  const result = db.prepare('DELETE FROM tags WHERE id = ?').run(req.params.id);
  if (result.changes === 0) return res.status(404).json({ error: 'Tag not found' });
  res.status(204).end();
});

module.exports = router;
