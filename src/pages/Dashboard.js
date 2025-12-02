import { useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Trophy, Flame } from 'lucide-react';
import { AuthContext } from '../context/AuthContext';

const Dashboard = () => {
  const { user, isLoggedIn, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  if (!isLoggedIn || !user) {
    navigate('/');
    return null;   
  }

  return (
    <div className="container text-center" style={{ paddingTop: '50px' }}>
      <h1>Welcome back, {user.username}!</h1>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(200px,1fr))',
        gap: '20px',
        margin: '40px 0'
      }}>
        <div style={{ background: 'rgba(255,255,255,0.1)', padding: '20px', borderRadius: '12px' }}>
          <Trophy size={40} color="#ffd700" />
          <h3>{user.totalPoints || 0}</h3>
          <p>Total Points</p>
        </div>
        <div style={{ background: 'rgba(255,255,255,0.1)', padding: '20px', borderRadius: '12px' }}>
          <Flame size={40} color="#ff6200" />
          <h3>{user.quizzesCompleted || 0}</h3>
          <p>Quizzes Completed</p>
        </div>
      </div>

      <motion.button
        className="primary-btn"
        style={{ fontSize: '1.5rem', padding: '20px 50px' }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => navigate('/quiz')}
      >
        Start New Quiz (15 Questions!)
      </motion.button>

      <br /><br />
      <button onClick={() => navigate('/profile')}>View Full Profile</button>
      <button onClick={logout} style={{ marginLeft: '10px' }}>Logout</button>
    </div>
  );
};

export default Dashboard;
