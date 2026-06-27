const express = require('express');
const router = express.Router();
const { authMiddleware } = require('../middleware/auth');
const pool = require('../config/database');
const { v4: uuidv4 } = require('uuid');

// Send message
router.post('/messages', authMiddleware, async (req, res) => {
  try {
    const { recipientId, courseId, subject, body } = req.body;
    const result = await pool.query(
      `INSERT INTO messages (uuid, sender_id, recipient_id, course_id, subject, body)
       VALUES ($1, $2, $3, $4, $5, $6)
       RETURNING *`,
      [uuidv4(), req.user.id, recipientId, courseId || null, subject, body]
    );
    res.status(201).json({ success: true, data: result.rows[0] });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// Get messages
router.get('/messages/inbox', authMiddleware, async (req, res) => {
  try {
    const result = await pool.query(
      `SELECT m.*, u.first_name, u.last_name FROM messages m
       LEFT JOIN users u ON m.sender_id = u.id
       WHERE m.recipient_id = $1
       ORDER BY m.created_at DESC`,
      [req.user.id]
    );
    res.json({ success: true, data: result.rows });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// Post announcement
router.post('/announcements', authMiddleware, async (req, res) => {
  try {
    const { courseId, title, content, priority } = req.body;
    const result = await pool.query(
      `INSERT INTO announcements (uuid, course_id, created_by, title, content, priority)
       VALUES ($1, $2, $3, $4, $5, $6)
       RETURNING *`,
      [uuidv4(), courseId, req.user.id, title, content, priority || 'normal']
    );
    res.status(201).json({ success: true, data: result.rows[0] });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// Get announcements
router.get('/announcements/:courseId', authMiddleware, async (req, res) => {
  try {
    const result = await pool.query(
      `SELECT a.*, u.first_name, u.last_name FROM announcements a
       LEFT JOIN users u ON a.created_by = u.id
       WHERE a.course_id = $1
       ORDER BY a.created_at DESC`,
      [req.params.courseId]
    );
    res.json({ success: true, data: result.rows });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

module.exports = router;
