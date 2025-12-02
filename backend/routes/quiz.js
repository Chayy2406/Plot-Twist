const express = require('express');
const router = express.Router();
const pool = require('../config/database');

router.get('/questions', async (req, res) => {
  try {
    const queryResult = await pool.query(`
      SELECT
        q.QuestionID as id,
        q.QuestionText as question,
        q.Difficulty as difficulty,
        q.CorrectAnswer,
        q.WrongAnswer1,
        q.WrongAnswer2,
        q.WrongAnswer3,
        m.Title as movieTitle,
        m.Director,
        m.ReleaseYear
      FROM Question q
      JOIN Movie m ON q.MovieID = m.MovieID
      ORDER BY RANDOM()
      LIMIT 15
    `);

    const formattedQuestions = queryResult.rows.map(q => {
      const answerChoices = [
        q.correctanswer,
        q.wronganswer1,
        q.wronganswer2,
        q.wronganswer3
      ];

      for (let i = answerChoices.length - 1; i > 0; i--) {
        const randomIndex = Math.floor(Math.random() * (i + 1));
        [answerChoices[i], answerChoices[randomIndex]] = [answerChoices[randomIndex], answerChoices[i]];
      }

      return {
        id: q.id,
        difficulty: q.difficulty,
        question: q.question,
        correctAnswer: q.correctanswer,
        options: answerChoices,
        movieTitle: q.movietitle,
        director: q.director,
        releaseYear: q.releaseyear
      };
    });

    res.json(formattedQuestions);

  } catch (err) {
    console.error('Could not load questions:', err);
    res.status(500).json({ error: 'Unable to load questions' });
  }
});

router.post('/start', async (req, res) => {
  const { userId } = req.body;

  try {
    if (!userId) {
      return res.status(400).json({ error: 'User ID required' });
    }

    const newSession = await pool.query(
      `INSERT INTO Quiz (UserID, StartTime, TotalQuestions, Score, CurrentStreak)
       VALUES ($1, CURRENT_TIMESTAMP, 15, 0, 0)
       RETURNING QuizSessionID, StartTime`,
      [userId]
    );

    const sessionData = newSession.rows[0];

    res.json({
      quizSessionId: sessionData.quizsessionid,
      startTime: sessionData.starttime,
      totalQuestions: 15
    });

  } catch (err) {
    console.error('Failed to start quiz:', err);
    res.status(500).json({ error: 'Could not start quiz' });
  }
});

router.post('/answer', async (req, res) => {
  const { quizSessionId, questionId, userAnswer, isCorrect } = req.body;

  try {
    if (!quizSessionId || !questionId || userAnswer === undefined || isCorrect === undefined) {
      return res.status(400).json({ error: 'Missing fields' });
    }

    const questionQuery = await pool.query(
      'SELECT Difficulty FROM Question WHERE QuestionID = $1',
      [questionId]
    );

    if (questionQuery.rows.length === 0) {
      return res.status(404).json({ error: 'Question not found' });
    }

    const questionDifficulty = questionQuery.rows[0].difficulty;

    let earnedPoints = 0;
    if (isCorrect) {
      if (questionDifficulty === 'Easy') {
        earnedPoints = 10;
      } else if (questionDifficulty === 'Medium') {
        earnedPoints = 20;
      } else if (questionDifficulty === 'Hard') {
        earnedPoints = 30;
      }
    }

    const quizData = await pool.query(
      'SELECT CurrentStreak, Score FROM Quiz WHERE QuizSessionID = $1',
      [quizSessionId]
    );

    if (quizData.rows.length === 0) {
      return res.status(404).json({ error: 'Quiz not found' });
    }

    let streak = quizData.rows[0].currentstreak || 0;
    let totalScore = quizData.rows[0].score || 0;

    if (isCorrect) {
      streak += 1;

      if (streak >= 10) {
        earnedPoints *= 3;
      } else if (streak >= 5) {
        earnedPoints *= 2;
      }
    } else {
      streak = 0;
    }

    await pool.query(
      `INSERT INTO Answer (QuizSessionID, QuestionID, UserAnswer, IsCorrect, PointsScored)
       VALUES ($1, $2, $3, $4, $5)`,
      [quizSessionId, questionId, userAnswer, isCorrect, earnedPoints]
    );

    const updatedScore = totalScore + earnedPoints;
    await pool.query(
      `UPDATE Quiz
       SET Score = $1, CurrentStreak = $2
       WHERE QuizSessionID = $3`,
      [updatedScore, streak, quizSessionId]
    );

    res.json({
      success: true,
      pointsScored: earnedPoints,
      currentStreak: streak,
      totalScore: updatedScore
    });

  } catch (err) {
    console.error('Answer submission failed:', err);
    res.status(500).json({ error: 'Could not submit answer' });
  }
});

router.post('/submit', async (req, res) => {
  const { userId, quizSessionId } = req.body;

  try {
    if (!userId || !quizSessionId) {
      return res.status(400).json({ error: 'Missing fields' });
    }

    await pool.query(
      `UPDATE Quiz SET EndTime = CURRENT_TIMESTAMP WHERE QuizSessionID = $1`,
      [quizSessionId]
    );

    const completedQuiz = await pool.query(
      'SELECT Score, CurrentStreak FROM Quiz WHERE QuizSessionID = $1',
      [quizSessionId]
    );

    const quizScore = completedQuiz.rows[0].score;
    const quizStreak = completedQuiz.rows[0].currentstreak;

    const userRecord = await pool.query(
      `SELECT TotalPoints, QuizzesCompleted, HighestScore, LongestStreak
       FROM "User" WHERE UserID = $1`,
      [userId]
    );

    if (userRecord.rows.length === 0) {
      return res.status(404).json({ error: 'User not found' });
    }

    const stats = userRecord.rows[0];
    const updatedPoints = stats.totalpoints + quizScore;
    const updatedQuizCount = stats.quizzescompleted + 1;
    const updatedHighScore = Math.max(stats.highestscore, quizScore);
    const updatedLongestStreak = Math.max(stats.longeststreak, quizStreak);

    const accuracyQuery = await pool.query(
      `SELECT
        COUNT(*) FILTER (WHERE IsCorrect = true) as correct,
        COUNT(*) as total
       FROM Answer a
       JOIN Quiz q ON a.QuizSessionID = q.QuizSessionID
       WHERE q.UserID = $1`,
      [userId]
    );

    const correctCount = parseInt(accuracyQuery.rows[0].correct);
    const answerCount = parseInt(accuracyQuery.rows[0].total);
    const updatedAccuracy = answerCount > 0 ? ((correctCount / answerCount) * 100).toFixed(2) : 0;

    await pool.query(
      `UPDATE "User"
       SET TotalPoints = $1,
           QuizzesCompleted = $2,
           HighestScore = $3,
           LongestStreak = $4,
           Accuracy = $5
       WHERE UserID = $6`,
      [updatedPoints, updatedQuizCount, updatedHighScore, updatedLongestStreak, updatedAccuracy, userId]
    );

    res.json({
      success: true,
      message: 'Quiz complete',
      stats: {
        score: quizScore,
        totalPoints: updatedPoints,
        quizzesCompleted: updatedQuizCount,
        highestScore: updatedHighScore,
        longestStreak: updatedLongestStreak,
        accuracy: parseFloat(updatedAccuracy)
      }
    });

  } catch (err) {
    console.error('Quiz submission error:', err);
    res.status(500).json({ error: 'Submission failed' });
  }
});

module.exports = router;
