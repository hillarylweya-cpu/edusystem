const express = require('express');
const router = express.Router();
const { authMiddleware, authorizeRole } = require('../middleware/auth');
const pool = require('../config/database');
const { v4: uuidv4 } = require('uuid');

// Get all students
router.get('/', authMiddleware, async (req, res) => {
  try {
    const result = await pool.query(
      `SELECT s.*, u.email, u.first_name, u.last_name, u.phone FROM students s
       LEFT JOIN users u ON s.user_id = u.id
       ORDER BY s.created_at DESC`
    );
    res.json({ success: true, data: result.rows });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// Enroll student in course
router.post('/enroll', authMiddleware, async (req, res) => {
  try {
    const { studentId, courseId } = req.body;
    const result = await pool.query(
      `INSERT INTO course_enrollments (uuid, student_id, course_id)
       VALUES ($1, $2, $3)
       RETURNING *`,
      [uuidv4(), studentId, courseId]
    );
    res.status(201).json({ success: true, data: result.rows[0] });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// Get student courses
router.get('/:studentId/courses', authMiddleware, async (req, res) => {
  try {
    const result = await pool.query(
      `SELECT c.* FROM courses c
       INNER JOIN course_enrollments ce ON c.id = ce.course_id
       WHERE ce.student_id = $1 AND ce.status = 'enrolled'`,
      [req.params.studentId]
    );
    res.json({ success: true, data: result.rows });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

module.exports = router;
