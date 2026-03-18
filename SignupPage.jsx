import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { Mail, Lock, User, AlertCircle } from 'lucide-react';
import { Button } from '../components/ui/button';

const SignupPage = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  
  const { signup } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (password.length < 6) {
      setError('Parola trebuie să aibă minim 6 caractere');
      return;
    }

    setLoading(true);
    const result = await signup(email, password, name);
    
    if (result.success) {
      navigate('/capitole');
    } else {
      setError(result.error);
    }
    
    setLoading(false);
  };

  return (
    <div className="auth-page">
      <div className="auth-container">
        <div className="auth-card">
          <h1 className="auth-title">Începe acum</h1>
          <p className="auth-subtitle">Capitolul 1 este GRATUIT</p>

          {error && (
            <div className="error-message">
              <AlertCircle size={20} />
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="auth-form">
            <div className="form-group">
              <label htmlFor="name">
                <User size={20} />
                Nume
              </label>
              <input
                id="name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Numele tău"
              />
            </div>

            <div className="form-group">
              <label htmlFor="email">
                <Mail size={20} />
                Email
              </label>
              <input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="exemplu@email.com"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="password">
                <Lock size={20} />
                Parolă
              </label>
              <input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Minim 6 caractere"
                required
              />
            </div>

            <Button
              type="submit"
              className="auth-submit"
              disabled={loading}
            >
              {loading ? 'Se creează contul...' : 'Creează cont gratuit'}
            </Button>
          </form>

          <div className="auth-footer">
            <p>Ai deja cont?{' '}
              <Link to="/login" className="auth-link">
                Intră în cont
              </Link>
            </p>
          </div>
        </div>
      </div>

      <style jsx>{`
        .auth-page {
          min-height: calc(100vh - 80px);
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 2rem;
          background: radial-gradient(ellipse at center, rgba(220, 38, 38, 0.1) 0%, #000000 70%);
        }

        .auth-container {
          width: 100%;
          max-width: 480px;
        }

        .auth-card {
          background: rgba(15, 15, 16, 0.95);
          border: 1px solid rgba(251, 146, 60, 0.3);
          border-radius: 24px;
          padding: 3rem;
          box-shadow: 0 20px 60px rgba(0, 0, 0, 0.5);
        }

        .auth-title {
          font-size: 2.5rem;
          font-weight: 900;
          color: #ffffff;
          margin-bottom: 0.5rem;
        }

        .auth-subtitle {
          font-size: 1.1rem;
          color: #10b981;
          font-weight: 600;
          margin-bottom: 2rem;
        }

        .error-message {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          background: rgba(239, 68, 68, 0.1);
          border: 1px solid rgba(239, 68, 68, 0.3);
          color: #ef4444;
          padding: 1rem;
          border-radius: 12px;
          margin-bottom: 1.5rem;
          font-size: 0.95rem;
        }

        .auth-form {
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
        }

        .form-group {
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
        }

        .form-group label {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          font-size: 0.95rem;
          font-weight: 600;
          color: #d1d5db;
        }

        .form-group input {
          background: rgba(31, 41, 55, 0.5);
          border: 1px solid rgba(75, 85, 99, 0.5);
          border-radius: 10px;
          padding: 1rem;
          font-size: 1rem;
          color: #ffffff;
          transition: border-color 0.2s, background 0.2s;
        }

        .form-group input:focus {
          outline: none;
          border-color: #fb923c;
          background: rgba(31, 41, 55, 0.8);
        }

        .form-group input::placeholder {
          color: #6b7280;
        }

        .auth-submit {
          width: 100%;
          background: linear-gradient(135deg, #dc2626 0%, #ea580c 100%);
          padding: 1.25rem;
          font-size: 1.1rem;
          font-weight: 700;
          margin-top: 1rem;
        }

        .auth-submit:disabled {
          opacity: 0.6;
          cursor: not-allowed;
        }

        .auth-footer {
          margin-top: 2rem;
          text-align: center;
          color: #9ca3af;
        }

        .auth-link {
          color: #fb923c;
          font-weight: 600;
          text-decoration: none;
        }

        .auth-link:hover {
          color: #f97316;
          text-decoration: underline;
        }

        @media (max-width: 640px) {
          .auth-card {
            padding: 2rem;
          }

          .auth-title {
            font-size: 2rem;
          }
        }
      `}</style>
    </div>
  );
};

export default SignupPage;
