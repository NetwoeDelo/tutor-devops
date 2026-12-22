const express = require('express');
const db = require('./db');

const router = express.Router();

router.get('/', async (req, res) => {
  const result = await db.query(`
    SELECT tutors.id, users.name, tutors.subject, tutors.price
    FROM tutors
    JOIN users ON tutors.user_id = users.id
  `);

  res.json(result.rows);
});

router.post('/', async (req, res) => {
  const { user_id, subject, price } = req.body;

  const result = await db.query(
    'INSERT INTO tutors (user_id, subject, price) VALUES ($1, $2, $3) RETURNING *',
    [user_id, subject, price]
  );

  res.status(201).json(result.rows[0]);
});

module.exports = router;