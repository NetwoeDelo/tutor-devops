const express = require('express');
const db = require('./db');

const router = express.Router();

router.get('/', async (req, res) => {
  const result = await db.query('SELECT * FROM bookings');
  res.json(result.rows);
});

router.post('/', async (req, res) => {
  const { student_id, tutor_id, lesson_date } = req.body;

  const result = await db.query(
    'INSERT INTO bookings (student_id, tutor_id, lesson_date) VALUES ($1, $2, $3) RETURNING *',
    [student_id, tutor_id, lesson_date]
  );

  res.status(201).json(result.rows[0]);
});

module.exports = router;