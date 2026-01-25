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
    <div style={{ 
      maxWidth: '450px', 
      margin: '50px auto', 
      padding: '30px',
      backgroundColor: '#ffffff',
      borderRadius: '8px',
      boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
      width: '100%'
    }}>
      <h2 style={{ color: '#2c3e50', textAlign: 'center', marginTop: 0 }}>Logowanie</h2>
      {error && <p style={{ color: '#e74c3c', textAlign: 'center', backgroundColor: '#ffeaea', padding: '10px', borderRadius: '4px' }}>{error}</p>}
      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: '20px' }}>
          <label style={{ display: 'block', marginBottom: '8px', color: '#34495e', fontWeight: '500' }}>Email:</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            style={{ width: '100%', padding: '10px', boxSizing: 'border-box' }}
          />
        </div>
        <div style={{ marginBottom: '20px' }}>
          <label style={{ display: 'block', marginBottom: '8px', color: '#34495e', fontWeight: '500' }}>Hasło:</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            style={{ width: '100%', padding: '10px', boxSizing: 'border-box' }}
          />
        </div>
        <div style={{ display: 'flex', gap: '10px', justifyContent: 'center' }}>
          <button 
            type="submit" 
            style={{ 
              padding: '12px 24px', 
              backgroundColor: '#3498db',
              color: 'white',
              border: 'none',
              borderRadius: '4px',
              cursor: 'pointer',
              fontWeight: '500'
            }}
          >
            Zaloguj
          </button>
          <button 
            type="button" 
            onClick={() => navigate('/register')}
            style={{ 
              padding: '12px 24px',
              backgroundColor: '#95a5a6',
              color: 'white',
              border: 'none',
              borderRadius: '4px',
              cursor: 'pointer'
            }}
          >
            Zarejestruj się
          </button>
        </div>
      </form>
      <p style={{ marginTop: '20px', fontSize: '14px', color: '#7f8c8d', textAlign: 'center' }}>
        Test account: test@example.com / password123
      </p>
    </div>
  );
};

export default Login;
