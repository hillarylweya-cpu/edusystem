const express = require('express');
const router = express.Router();
const { authMiddleware, authorizeRole } = require('../middleware/auth');
const pool = require('../config/database');
const { v4: uuidv4 } = require('uuid');

// Record grade
router.post('/', authMiddleware, authorizeRole(['teacher', 'admin']), async (req, res) => {
  try {
    const { studentId, courseId, assignmentName, marksObtained, marksTotal, weight } = req.body;
    const gradePoint = (marksObtained / marksTotal) * 100;
    let gradeLetter = 'F';
    if (gradePoint >= 90) gradeLetter = 'A';
    else if (gradePoint >= 80) gradeLetter = 'B';
    else if (gradePoint >= 70) gradeLetter = 'C';
    else if (gradePoint >= 60) gradeLetter = 'D';

    const result = await pool.query(
      `INSERT INTO grades (uuid, student_id, course_id, assignment_name, marks_obtained, marks_total, weight, grade_letter)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
       RETURNING *`,
      [uuidv4(), studentId, courseId, assignmentName, marksObtained, marksTotal, weight || 1.0, gradeLetter]
    );
    res.status(201).json({ success: true, data: result.rows[0] });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// Get student grades
router.get('/:studentId/course/:courseId', authMiddleware, async (req, res) => {
  try {
    const result = await pool.query(
      `SELECT * FROM grades
       WHERE student_id = $1 AND course_id = $2
       ORDER BY created_at DESC`,
      [req.params.studentId, req.params.courseId]
    );
    res.json({ success: true, data: result.rows });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

module.exports = router;
