const express = require('express');
const router = express.Router();
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const pool = require('../config/database');

router.post('/register', async (req, res) => {
  const { username, email, password } = req.body;

  try {
    if (!username || !email || !password) {
      return res.status(400).json({ error: 'All fields are required' });
    }

    const checkUser = await pool.query(
      'SELECT * FROM "User" WHERE Email = $1 OR Username = $2',
      [email, username]
    );

    if (checkUser.rows.length > 0) {
      return res.status(409).json({ error: 'Username or email already taken' });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const newUserResult = await pool.query(
      `INSERT INTO "User" (Username, Email, Password)
       VALUES ($1, $2, $3)
       RETURNING UserID, Username, Email, TotalPoints, QuizzesCompleted, HighestScore, LongestStreak, Accuracy, CreatedAt`,
      [username, email, hashedPassword]
    );

    const userData = newUserResult.rows[0];

    const authToken = jwt.sign(
      { userId: userData.userid, email: userData.email },
      process.env.JWT_SECRET || 'default_secret_key',
      { expiresIn: '7d' }
    );

    res.status(201).json({
      message: 'Registration successful',
      token: authToken,
      user: {
        id: userData.userid,
        username: userData.username,
        email: userData.email,
        totalPoints: userData.totalpoints,
        quizzesCompleted: userData.quizzescompleted,
        highestScore: userData.highestscore,
        longestStreak: userData.longeststreak,
        accuracy: parseFloat(userData.accuracy || 0)
      }
    });

  } catch (err) {
    console.error('Error during registration:', err);
    res.status(500).json({ error: 'Server error occurred' });
  }
});

router.post('/login', async (req, res) => {
  const { email, password } = req.body;

  try {
    if (!email || !password) {
      return res.status(400).json({ error: 'Please provide email and password' });
    }

    const userQuery = await pool.query(
      'SELECT * FROM "User" WHERE Email = $1',
      [email]
    );

    if (userQuery.rows.length === 0) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }

    const userRecord = userQuery.rows[0];

    const passwordMatch = await bcrypt.compare(password, userRecord.password);

    if (!passwordMatch) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }

    const authToken = jwt.sign(
      { userId: userRecord.userid, email: userRecord.email },
      process.env.JWT_SECRET || 'default_secret_key',
      { expiresIn: '7d' }
    );

    res.json({
      message: 'Login successful',
      token: authToken,
      user: {
        id: userRecord.userid,
        username: userRecord.username,
        email: userRecord.email,
        totalPoints: userRecord.totalpoints,
        quizzesCompleted: userRecord.quizzescompleted,
        highestScore: userRecord.highestscore,
        longestStreak: userRecord.longeststreak,
        accuracy: parseFloat(userRecord.accuracy || 0)
      }
    });

  } catch (err) {
    console.error('Login failed:', err);
    res.status(500).json({ error: 'Server error occurred' });
  }
});

module.exports = router;
