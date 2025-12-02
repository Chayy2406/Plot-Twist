import axios from 'axios';

const API_BASE_URL = 'http://localhost:5002/api';

axios.defaults.baseURL = API_BASE_URL;

const getAuthToken = () => {
  return localStorage.getItem('authToken');
};

const setAuthToken = (token) => {
  localStorage.setItem('authToken', token);
};

const removeAuthToken = () => {
  localStorage.removeItem('authToken');
};

export const registerUser = async (username, email, password) => {
  try {
    const response = await axios.post('/auth/register', {
      username,
      email,
      password
    });

    if (response.data.token) {
      setAuthToken(response.data.token);
    }

    return response.data.user;
  } catch (error) {
    throw error.response?.data?.error || 'Registration failed';
  }
};

export const loginUser = async (email, password) => {
  try {
    const response = await axios.post('/auth/login', {
      email,
      password
    });

    if (response.data.token) {
      setAuthToken(response.data.token);
    }

    return response.data.user;
  } catch (error) {
    throw error.response?.data?.error || 'Login failed';
  }
};

export const logoutUser = () => {
  removeAuthToken();
};

export const fetchQuestions = async () => {
  try {
    const response = await axios.get('/quiz/questions');
    return response.data;
  } catch (error) {
    throw error.response?.data?.error || 'Failed to fetch questions';
  }
};

export const submitQuiz = async (quizData) => {
  try {
    const response = await axios.post('/quiz/submit', {
      userId: quizData.userId,
      score: quizData.score,
      totalQuestions: quizData.totalQuestions,
      streak: quizData.streak,
      timeTaken: quizData.timeTaken
    });

    return response.data;
  } catch (error) {
    throw error.response?.data?.error || 'Failed to submit quiz';
  }
};

export const getUserProfile = async (userId) => {
  try {
    const response = await axios.get(`/user/${userId}`);
    return response.data;
  } catch (error) {
    throw error.response?.data?.error || 'Failed to fetch user profile';
  }
};

export { getAuthToken, setAuthToken, removeAuthToken };
