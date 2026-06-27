const express = require('express');
const router = express.Router();
const { authMiddleware, authorizeRole } = require('../middleware/auth');
const pool = require('../config/database');
const { v4: uuidv4 } = require('uuid');

// Get all courses
router.get('/', authMiddleware, async (req, res) => {
  try {
    const result = await pool.query(
      `SELECT c.*, u.first_name, u.last_name FROM courses c
       LEFT JOIN users u ON c.teacher_id = u.id
       WHERE c.is_active = true ORDER BY c.created_at DESC`
    );
    res.json({ success: true, data: result.rows });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// Create course (teacher/admin only)
router.post('/', authMiddleware, authorizeRole(['teacher', 'admin']), async (req, res) => {
  try {
    const { name, description, code, capacity, semester, credits } = req.body;
    const result = await pool.query(
      `INSERT INTO courses (uuid, name, description, code, teacher_id, capacity, semester, credits)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
       RETURNING *`,
      [uuidv4(), name, description, code, req.user.id, capacity || 30, semester, credits || 3]
    );
    res.status(201).json({ success: true, data: result.rows[0] });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// Update course
router.put('/:id', authMiddleware, authorizeRole(['teacher', 'admin']), async (req, res) => {
  try {
    const { name, description, capacity, semester } = req.body;
    const result = await pool.query(
      `UPDATE courses SET name = $1, description = $2, capacity = $3, semester = $4, updated_at = CURRENT_TIMESTAMP
       WHERE id = $5 RETURNING *`,
      [name, description, capacity, semester, req.params.id]
    );
    if (result.rows.length === 0) {
      return res.status(404).json({ success: false, message: 'Course not found' });
    }
    res.json({ success: true, data: result.rows[0] });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// Delete course
router.delete('/:id', authMiddleware, authorizeRole(['admin']), async (req, res) => {
  try {
    const result = await pool.query(
      'UPDATE courses SET is_active = false, updated_at = CURRENT_TIMESTAMP WHERE id = $1 RETURNING id',
      [req.params.id]
    );
    if (result.rows.length === 0) {
      return res.status(404).json({ success: false, message: 'Course not found' });
    }
    res.json({ success: true, message: 'Course deleted' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

module.exports = router;
