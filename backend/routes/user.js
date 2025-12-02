const express = require('express');
const router = express.Router();
const pool = require('../config/database');

router.get('/:userId', async (req, res) => {
  const { userId } = req.params;

  try {
    const userResult = await pool.query(
      `SELECT UserID, Username, Email, TotalPoints, QuizzesCompleted, HighestScore, LongestStreak, Accuracy, CreatedAt
       FROM "User" WHERE UserID = $1`,
      [userId]
    );

    if (userResult.rows.length === 0) {
      return res.status(404).json({ error: 'User not found' });
    }

    const user = userResult.rows[0];

    const historyResult = await pool.query(
      `SELECT
        q.QuizSessionID,
        q.Score,
        q.TotalQuestions,
        q.CurrentStreak as streak,
        q.StartTime,
        q.EndTime,
        COUNT(a.AnswerID) FILTER (WHERE a.IsCorrect = true) as correctAnswers
       FROM Quiz q
       LEFT JOIN Answer a ON q.QuizSessionID = a.QuizSessionID
       WHERE q.UserID = $1 AND q.EndTime IS NOT NULL
       GROUP BY q.QuizSessionID, q.Score, q.TotalQuestions, q.CurrentStreak, q.StartTime, q.EndTime
       ORDER BY q.EndTime DESC
       LIMIT 10`,
      [userId]
    );

    res.json({
      user: {
        id: user.userid,
        username: user.username,
        email: user.email,
        totalPoints: user.totalpoints,
        quizzesCompleted: user.quizzescompleted,
        highestScore: user.highestscore,
        longestStreak: user.longeststreak,
        accuracy: parseFloat(user.accuracy || 0),
        memberSince: user.createdat
      },
      recentQuizzes: historyResult.rows.map(quiz => ({
        quizSessionId: quiz.quizsessionid,
        score: quiz.score,
        totalQuestions: quiz.totalquestions,
        streak: quiz.streak,
        correctAnswers: quiz.correctanswers,
        accuracy: quiz.totalquestions > 0 ? ((quiz.correctanswers / quiz.totalquestions) * 100).toFixed(2) : 0,
        startTime: quiz.starttime,
        endTime: quiz.endtime
      }))
    });

  } catch (error) {
    console.error('Error fetching user profile:', error);
    res.status(500).json({ error: 'Failed to fetch user profile' });
  }
});

router.get('/leaderboard/top', async (req, res) => {
  const limit = parseInt(req.query.limit) || 10;

  try {
    const result = await pool.query(
      `SELECT
        UserID as id,
        Username as username,
        TotalPoints as totalPoints,
        QuizzesCompleted as quizzesCompleted,
        HighestScore as highestScore,
        LongestStreak as longestStreak,
        Accuracy as accuracy,
        ROUND(CAST(TotalPoints AS NUMERIC) / NULLIF(QuizzesCompleted, 0), 2) AS avgPointsPerQuiz
       FROM "User"
       WHERE QuizzesCompleted > 0
       ORDER BY TotalPoints DESC, HighestScore DESC
       LIMIT $1`,
      [limit]
    );

    res.json({
      leaderboard: result.rows.map((user, index) => ({
        rank: index + 1,
        id: user.id,
        username: user.username,
        totalPoints: user.totalpoints,
        quizzesCompleted: user.quizzescompleted,
        highestScore: user.highestscore,
        longestStreak: user.longeststreak,
        accuracy: parseFloat(user.accuracy || 0),
        avgPointsPerQuiz: parseFloat(user.avgpointsperquiz || 0)
      }))
    });

  } catch (error) {
    console.error('Error fetching leaderboard:', error);
    res.status(500).json({ error: 'Failed to fetch leaderboard' });
  }
});

router.get('/:userId/history', async (req, res) => {
  const { userId } = req.params;
  const limit = parseInt(req.query.limit) || 20;

  try {
    const result = await pool.query(
      `SELECT
        q.QuizSessionID as quizSessionId,
        q.Score as score,
        q.TotalQuestions as totalQuestions,
        q.CurrentStreak as streak,
        q.StartTime as startTime,
        q.EndTime as endTime,
        COUNT(a.AnswerID) as answersCount,
        COUNT(a.AnswerID) FILTER (WHERE a.IsCorrect = true) as correctAnswers
       FROM Quiz q
       LEFT JOIN Answer a ON q.QuizSessionID = a.QuizSessionID
       WHERE q.UserID = $1 AND q.EndTime IS NOT NULL
       GROUP BY q.QuizSessionID, q.Score, q.TotalQuestions, q.CurrentStreak, q.StartTime, q.EndTime
       ORDER BY q.EndTime DESC
       LIMIT $2`,
      [userId, limit]
    );

    res.json({
      history: result.rows.map(quiz => ({
        quizSessionId: quiz.quizsessionid,
        score: quiz.score,
        totalQuestions: quiz.totalquestions,
        streak: quiz.streak,
        correctAnswers: quiz.correctanswers,
        accuracy: quiz.totalquestions > 0 ? ((quiz.correctanswers / quiz.totalquestions) * 100).toFixed(2) : 0,
        startTime: quiz.starttime,
        endTime: quiz.endtime,
        duration: quiz.endtime && quiz.starttime ?
          Math.round((new Date(quiz.endtime) - new Date(quiz.starttime)) / 1000) : null
      }))
    });

  } catch (error) {
    console.error('Error fetching quiz history:', error);
    res.status(500).json({ error: 'Failed to fetch quiz history' });
  }
});

router.get('/quiz/:quizSessionId/answers', async (req, res) => {
  const { quizSessionId } = req.params;

  try {
    const result = await pool.query(
      `SELECT
        a.AnswerID as answerId,
        a.UserAnswer as userAnswer,
        a.IsCorrect as isCorrect,
        a.PointsScored as pointsScored,
        a.AnsweredAt as answeredAt,
        q.QuestionText as questionText,
        q.CorrectAnswer as correctAnswer,
        q.Difficulty as difficulty,
        m.Title as movieTitle
       FROM Answer a
       JOIN Question q ON a.QuestionID = q.QuestionID
       JOIN Movie m ON q.MovieID = m.MovieID
       WHERE a.QuizSessionID = $1
       ORDER BY a.AnsweredAt ASC`,
      [quizSessionId]
    );

    res.json({
      answers: result.rows.map(answer => ({
        answerId: answer.answerid,
        userAnswer: answer.useranswer,
        correctAnswer: answer.correctanswer,
        isCorrect: answer.iscorrect,
        pointsScored: answer.pointsscored,
        questionText: answer.questiontext,
        difficulty: answer.difficulty,
        movieTitle: answer.movietitle,
        answeredAt: answer.answeredat
      }))
    });

  } catch (error) {
    console.error('Error fetching quiz answers:', error);
    res.status(500).json({ error: 'Failed to fetch quiz answers' });
  }
});

module.exports = router;
