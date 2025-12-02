import { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';

const Profile = () => {
  const { user } = useContext(AuthContext);

  return (
    <div>
      <h2>Profile</h2>
      <p>Username: {user.username}</p>
      <p>Total Quizzes: {user.quizzesCompleted}</p>
      <p>Total Points: {user.totalPoints}</p>
      <p>Accuracy: {user.accuracy}%</p>
      <p>Highest Score: {user.highestScore}</p>
      <p>Longest Streak: {user.longestStreak}</p>
    </div>
  );
};

export default Profile;
