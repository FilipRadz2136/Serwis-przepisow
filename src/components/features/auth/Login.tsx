import { useState, FormEvent } from 'react';
import { useDispatch } from 'react-redux';
import { login } from '../../../app/authSlice';
import { useNavigate } from 'react-router-dom';
import { AppDispatch } from '../../../app/store';

const Login = () => {
  const [email, setEmail] = useState<string>('');
  const [password, setPassword] = useState<string>('');
  const [error, setError] = useState<string>('');
  const dispatch = useDispatch<AppDispatch>();
  const navigate = useNavigate();

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError('');
    
    dispatch(login({ email, password }));
    navigate('/');
  };

  return (
    <div style={{ maxWidth: '400px', margin: '50px auto', padding: '20px' }}>
      <h2>Logowanie</h2>
      {error && <p style={{ color: 'red' }}>{error}</p>}
      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: '15px' }}>
          <label style={{ display: 'block', marginBottom: '5px' }}>Email:</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            style={{ width: '100%', padding: '8px' }}
          />
        </div>
        <div style={{ marginBottom: '15px' }}>
          <label style={{ display: 'block', marginBottom: '5px' }}>Hasło:</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            style={{ width: '100%', padding: '8px' }}
          />
        </div>
        <button type="submit" style={{ padding: '10px 20px', marginRight: '10px' }}>
          Zaloguj
        </button>
        <button 
          type="button" 
          onClick={() => navigate('/register')}
          style={{ padding: '10px 20px' }}
        >
          Zarejestruj się
        </button>
      </form>
      <p style={{ marginTop: '15px', fontSize: '14px', color: '#666' }}>
        Test account: test@example.com / password123
      </p>
    </div>
  );
};

export default Login;
