require('dotenv').config();
const client = require('@prometheus-io/client');
client.collectDefaultMetrics();
const express = require('express');
const db = require('./db');
const users = require('./users');
const tutors = require('./tutors');
const bookings = require('./bookings');

const app = express();

app.use(express.json());
app.use('/api/users', users);
app.use('/api/tutors', tutors);
app.use('/api/bookings', bookings);

app.get('/', (req, res) => {
  res.send('ЗнайКа работает!');
});

app.get('/health', async (req, res) => {
  try {
    await db.query('SELECT 1');
    res.json({ status: 'OK', database: 'connected' });
  } catch (error) {
    console.log(error);
    res.status(500).json({ status: 'ERROR' });
  }
});

app.get('/metrics', async (req, res) => {
  res.set('Content-Type', client.register.contentType);
  res.end(await client.register.metrics());
});

app.listen(process.env.PORT, () => {
  console.log('Сервер запущен на порту 3000');
});