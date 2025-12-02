import { useContext, useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import Confetti from 'react-confetti';
import { CircularProgressbar, buildStyles } from 'react-circular-progressbar';
import 'react-circular-progressbar/dist/styles.css';
import { Flame, Trophy, Clock, ArrowRight, Home } from 'lucide-react';
import { QuizContext } from '../context/QuizContext';
import { AuthContext } from '../context/AuthContext';
import { fetchQuestions, submitQuiz } from '../services/api';

const Quiz = () => {
  const { user, login } = useContext(AuthContext);
  const navigate = useNavigate();
  const [questions, setQuestions] = useState([]);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [timer, setTimer] = useState(30);
  const [selected, setSelected] = useState('');
  const [showFeedback, setShowFeedback] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);
  const [showConfetti, setShowConfetti] = useState(false);
  const [quizDone, setQuizDone] = useState(false);
  const [accuracy, setAccuracy] = useState(0);

  useEffect(() => {
    const load = async () => {
      const q = await fetchQuestions();
      setQuestions(q);
    };
    load();
  }, []);

  // Timer
  useEffect(() => {
    if (timer > 0 && !quizDone && !showFeedback) {
      const id = setTimeout(() => setTimer(timer - 1), 1000);
      return () => clearTimeout(id);
    } else if (timer === 0 && !showFeedback) {
      handleAnswer(''); // time out = wrong
    }
  }, [timer, showFeedback, quizDone]);

  const handleAnswer = (answer) => {
    if (showFeedback) return;
    setSelected(answer);
    const correct = answer === questions[currentIdx].correctAnswer;
    setIsCorrect(correct);
    setShowFeedback(true);
    if (correct) {
      setShowConfetti(true);
      setTimeout(() => setShowConfetti(false), 3000);
      let points = questions[currentIdx].difficulty === 'Easy' ? 10 : 
                   questions[currentIdx].difficulty === 'Medium' ? 20 : 30;
      const newStreak = streak + 1;
      setStreak(newStreak);
      if (newStreak === 5) points *= 2;
      if (newStreak === 10) points *= 3;
      setScore(score + points);
    } else {
      setStreak(0);
    }
    setTimeout(() => nextQuestion(correct), 2000);
  };

  const nextQuestion = async (wasCorrect) => {
    setShowFeedback(false);
    setSelected('');
    setTimer(30);
    if (currentIdx + 1 < questions.length) {
      setCurrentIdx(currentIdx + 1);
    } else {
      const finalScore = score + (wasCorrect ? (questions[currentIdx].difficulty === 'Easy' ? 10 : questions[currentIdx].difficulty === 'Medium' ? 20 : 30) : 0);
      const acc = Math.round((finalScore / (questions.length * 30)) * 100);
      setAccuracy(acc);
      setQuizDone(true);

      // Submit quiz results to backend
      try {
        const result = await submitQuiz({
          userId: user.id,
          score: finalScore,
          totalQuestions: questions.length,
          streak: streak,
          timeTaken: null
        });

        // Update user context with new stats from backend
        if (result.stats) {
          login({
            ...user,
            totalPoints: result.stats.totalPoints,
            quizzesCompleted: result.stats.quizzesCompleted,
            highestScore: result.stats.highestScore,
            longestStreak: result.stats.longestStreak,
            accuracy: result.stats.accuracy
          });
        }
      } catch (error) {
        console.error('Error submitting quiz:', error);
        // Still update local stats if backend fails
        login({
          ...user,
          totalPoints: user.totalPoints + finalScore,
          quizzesCompleted: user.quizzesCompleted + 1,
          highestScore: Math.max(user.highestScore || 0, finalScore),
          longestStreak: Math.max(user.longestStreak || 0, streak)
        });
      }
    }
  };

  if (questions.length === 0) return <div className="container"><h2>Loading epic questions...</h2></div>;

  if (quizDone) {
    return (
      <motion.div initial={{ scale: 0.8 }} animate={{ scale: 1 }} className="container text-center">
        {showConfetti && <Confetti recycle={false} />}
        <Trophy size={80} color="#ffd700" />
        <h1>Congratulations!</h1>
        <h2>You scored {score} points!</h2>
        <p>Accuracy: {accuracy}%</p>
        <p><Flame color={streak >= 5 ? "#ff6200" : "#666"} /> Streak: {streak}</p>
        <div style={{ width: 200, margin: '20px auto' }}>
          <CircularProgressbar value={accuracy} text={`${accuracy}%`} styles={buildStyles({ textColor: '#fff', pathColor: '#e50914' })} />
        </div>
        <button className="primary-btn" onClick={() => navigate('/dashboard')}>
          <Home size={20} /> Back to Dashboard
        </button>
        <button className="primary-btn" style={{ marginLeft: 10 }} onClick={() => window.location.reload()}>
          Play Again <ArrowRight />
        </button>
      </motion.div>
    );
  }

  const q = questions[currentIdx];
  const progress = ((currentIdx + 1) / questions.length) * 100;

  return (
    <div className="container">
      {showConfetti && <Confetti recycle={false} numberOfPieces={200} />}
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '20px' }}>
        <div><strong>Question {currentIdx + 1}/15</strong></div>
        <div><Flame color={streak >= 5 ? "#ff6200" : "#ccc"} /> Streak: {streak}</div>
        <div><Clock /> {timer}s</div>
      </div>
      <div style={{ width: 100, margin: '0 auto 20px' }}>
        <CircularProgressbar value={timer} maxValue={30} text={timer} styles={buildStyles({ pathColor: timer < 10 ? '#dc3545' : '#e50914' })} />
      </div>
      <motion.div
        key={currentIdx}
        initial={{ x: 300, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        exit={{ x: -300, opacity: 0 }}
      >
        <h2 style={{ textAlign: 'center', marginBottom: '30px' }}>
          {q.difficulty} • {q.question}
        </h2>
        <div>
          {q.options.map((opt) => (
            <motion.button
              key={opt}
              className={`option-btn ${selected === opt ? (isCorrect ? 'correct' : 'wrong') : ''}`}
              onClick={() => handleAnswer(opt)}
              disabled={showFeedback}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              {opt}
            </motion.button>
          ))}
        </div>
        <AnimatePresence>
          {showFeedback && (
            <motion.p
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              style={{ textAlign: 'center', fontSize: '1.5rem', marginTop: '20px' }}
            >
              {isCorrect ? '🎉 Correct!' : `✗ Wrong! Answer: ${q.correctAnswer}`}
            </motion.p>
          )}
        </AnimatePresence>
      </motion.div>
      <div style={{ marginTop: '20px', height: '10px', background: 'rgba(255,255,255,0.2)', borderRadius: '5px' }}>
        <motion.div style={{ height: '100%', background: '#e50914', borderRadius: '5px' }} 
          initial={{ width: 0 }} animate={{ width: `${progress}%` }} transition={{ duration: 0.5 }} />
      </div>
    </div>
  );
};

export default Quiz;
