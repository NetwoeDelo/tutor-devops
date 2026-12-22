
const express = require('express');
const db = require('./db');
const bcrypt = require('bcrypt');

const router = express.Router();

router.get('/', async (req, res) => {
  const result = await db.query('SELECT id, name, email, role FROM users');
  res.json(result.rows);
});

router.post('/register', async (req, res) => {
  const { name, email, password, role } = req.body;
  const hash = await bcrypt.hash(password, 10);

  const result = await db.query(
    'INSERT INTO users (name, email, password, role) VALUES ($1, $2, $3, $4) RETURNING id, name, email, role',
    [name, email, hash, role || 'student']
  );

  res.status(201).json(result.rows[0]);
});

router.post('/login', async (req, res) => {
  const { email, password } = req.body;

  const result = await db.query(
    'SELECT * FROM users WHERE email = $1',
    [email]
  );

  if (!result.rows.length) {
    return res.status(401).json({ error: 'Неверный логин или пароль' });
  }

  const user = result.rows[0];
  const valid = await bcrypt.compare(password, user.password);

  if (!valid) {
    return res.status(401).json({ error: 'Неверный логин или пароль' });
  }

  res.json({
    message: 'Вход выполнен',
    user: { id: user.id, name: user.name, role: user.role }
  });
});

module.exports = router;
