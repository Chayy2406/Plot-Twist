import { createContext, useState } from 'react';

export const QuizContext = createContext();

export const QuizProvider = ({ children }) => {
  const [questions, setQuestions] = useState([]); 
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [timer, setTimer] = useState(30); 
  const [quizCompleted, setQuizCompleted] = useState(false);


  return (
    <QuizContext.Provider value={{ questions, setQuestions, currentQuestionIndex, setCurrentQuestionIndex, score, setScore, streak, setStreak, timer, setTimer, quizCompleted, setQuizCompleted }}>
      {children}
    </QuizContext.Provider>
  );
};