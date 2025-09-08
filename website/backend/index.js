import express from 'express';
import mysql from 'mysql2/promise';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import dotenv from 'dotenv';
import cors from 'cors';
dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

const db = await mysql.createPool({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  port: process.env.DB_PORT,
});

function generateToken(user) {
  return jwt.sign({
    id: user.id,
    fullName: user.fullName,
    email: user.email,
    employeeId: user.employeeId,
    phoneNumber: user.phoneNumber,
  }, process.env.JWT_SECRET, { expiresIn: '1d' });
}

app.post('/auth/signup', async (req, res) => {
  const { fullName, employeeId, email, phoneNumber, password } = req.body;
  if (!fullName || !employeeId || !email || !phoneNumber || !password) {
    return res.status(400).json({ error: 'All fields are required.' });
  }
  try {
    const [existing] = await db.query('SELECT id FROM users WHERE email = ? OR employeeId = ?', [email, employeeId]);
    if (existing.length > 0) {
      return res.status(409).json({ error: 'User already exists.' });
    }
    const hashedPassword = await bcrypt.hash(password, 10);
    const [result] = await db.query(
      'INSERT INTO users (fullName, employeeId, email, phoneNumber, password) VALUES (?, ?, ?, ?, ?)',
      [fullName, employeeId, email, phoneNumber, hashedPassword]
    );
    const user = { id: result.insertId, fullName, employeeId, email, phoneNumber };
    const token = generateToken(user);
    res.json({ token, user });
  } catch (err) {
    res.status(500).json({ error: 'Server error.' });
  }
});

app.post('/auth/login', async (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) {
    return res.status(400).json({ error: 'Email and password required.' });
  }
  try {
    const [rows] = await db.query('SELECT * FROM users WHERE email = ?', [email]);
    if (rows.length === 0) {
      return res.status(401).json({ error: 'Invalid credentials.' });
    }
    const user = rows[0];
    const valid = await bcrypt.compare(password, user.password);
    if (!valid) {
      return res.status(401).json({ error: 'Invalid credentials.' });
    }
    const token = generateToken(user);
    res.json({ token, user: {
      id: user.id,
      fullName: user.fullName,
      employeeId: user.employeeId,
      email: user.email,
      phoneNumber: user.phoneNumber,
    }});
  } catch (err) {
    res.status(500).json({ error: 'Server error.' });
  }
});

app.listen(5000, () => {
  console.log('Server running on port 5000');
});
