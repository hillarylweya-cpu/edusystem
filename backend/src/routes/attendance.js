const express = require('express');
const router = express.Router();
const { authMiddleware, authorizeRole } = require('../middleware/auth');
const pool = require('../config/database');
const { v4: uuidv4 } = require('uuid');

// Mark attendance
router.post('/', authMiddleware, authorizeRole(['teacher', 'admin']), async (req, res) => {
  try {
    const { studentId, courseId, attendanceDate, status, remarks } = req.body;
    const result = await pool.query(
      `INSERT INTO attendance (uuid, student_id, course_id, attendance_date, status, remarks)
       VALUES ($1, $2, $3, $4, $5, $6)
       RETURNING *`,
      [uuidv4(), studentId, courseId, attendanceDate, status, remarks]
    );
    res.status(201).json({ success: true, data: result.rows[0] });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// Get attendance report
router.get('/:studentId/course/:courseId', authMiddleware, async (req, res) => {
  try {
    const result = await pool.query(
      `SELECT * FROM attendance
       WHERE student_id = $1 AND course_id = $2
       ORDER BY attendance_date DESC`,
      [req.params.studentId, req.params.courseId]
    );
    const stats = {
      total: result.rows.length,
      present: result.rows.filter(r => r.status === 'present').length,
      absent: result.rows.filter(r => r.status === 'absent').length,
      late: result.rows.filter(r => r.status === 'late').length,
      percentage: result.rows.length > 0 ? ((result.rows.filter(r => r.status === 'present').length / result.rows.length) * 100).toFixed(2) : 0
    };
    res.json({ success: true, data: result.rows, stats });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

module.exports = router;
