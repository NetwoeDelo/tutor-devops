const request = require('supertest');
const db = require('../src/db');
const express = require('express');
const users = require('../src/users');
const tutors = require('../src/tutors');
const bookings = require('../src/bookings');

const app = express();
app.use(express.json());
app.use('/api/users', users);
app.use('/api/tutors', tutors);
app.use('/api/bookings', bookings);

test('GET users возвращает 200', async () => {
  const res = await request(app).get('/api/users');
  expect(res.statusCode).toBe(200);
});

test('GET tutors возвращает 200', async () => {
  const res = await request(app).get('/api/tutors');
  expect(res.statusCode).toBe(200);
});

test('GET bookings возвращает 200', async () => {
  const res = await request(app).get('/api/bookings');
  expect(res.statusCode).toBe(200);
});

afterAll(async () => {
  await db.end();
});