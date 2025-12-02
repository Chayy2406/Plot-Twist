import { useContext, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { loginUser } from '../services/api';

const Login = () => {
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const userData = await loginUser(email, password);
      login(userData);
      navigate('/dashboard');
    } catch (err) {
      setError('Login failed');
    }
  };

  return (
    <div className="container text-center" style={{ paddingTop: '100px' }}>
      <h1 style={{ fontSize: '3rem', marginBottom: '40px' }}>Plot Twist</h1>
      <form onSubmit={handleSubmit} style={{ maxWidth: '400px', margin: '0 auto' }}>
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          style={{ width: '100%', padding: '15px', margin: '10px 0', borderRadius: '8px', border: 'none', fontSize: '1rem' }}
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          style={{ width: '100%', padding: '15px', margin: '10px 0', borderRadius: '8px', border: 'none', fontSize: '1rem' }}
        />
        <button type="submit" className="primary-btn" style={{ width: '100%', padding: '15px', fontSize: '1.2rem' }}>
          Login & Play
        </button>
      </form>
      {error && <p style={{ color: '#ff6b6b', marginTop: '20px' }}>{error}</p>}
    </div>
  );
};

export default Login;
