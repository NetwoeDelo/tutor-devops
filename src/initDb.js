const db = require('./db');

async function initDb() {
  await db.query(`
    CREATE TABLE IF NOT EXISTS users (
      id SERIAL PRIMARY KEY,
      name VARCHAR(100) NOT NULL,
      email VARCHAR(100) UNIQUE NOT NULL,
      password VARCHAR(255) NOT NULL,
      role VARCHAR(20) NOT NULL DEFAULT 'student'
    )
  `);

  await db.query(`
    CREATE TABLE IF NOT EXISTS tutors (
      id SERIAL PRIMARY KEY,
      user_id INTEGER REFERENCES users(id),
      subject VARCHAR(100) NOT NULL,
      price INTEGER NOT NULL
    )
  `);

  console.log('Все таблицы созданы');

    await db.query(`
    CREATE TABLE IF NOT EXISTS bookings (
      id SERIAL PRIMARY KEY,
      student_id INTEGER REFERENCES users(id),
      tutor_id INTEGER REFERENCES tutors(id),
      lesson_date TIMESTAMP NOT NULL,
      status VARCHAR(20) DEFAULT 'pending'
    )
  `);

  await db.end();
}

initDb().catch(console.error);