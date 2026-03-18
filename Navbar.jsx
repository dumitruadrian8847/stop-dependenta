import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { LogOut, User, Crown } from 'lucide-react';
import { Button } from './ui/button';

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-brand">
          <h1 className="brand-title">Ghid Dependență</h1>
        </Link>

        <div className="navbar-menu">
          {user ? (
            <>
              {user.is_premium && (
                <div className="premium-badge">
                  <Crown className="crown-icon" />
                  <span>Premium</span>
                </div>
              )}
              
              <Link to="/capitole" className="nav-link">
                Capitole
              </Link>
              
              <div className="user-menu">
                <User className="user-icon" />
                <span className="user-email">{user.email}</span>
                <Button
                  onClick={handleLogout}
                  variant="ghost"
                  className="logout-button"
                >
                  <LogOut size={18} />
                </Button>
              </div>
            </>
          ) : (
            <>
              <Link to="/login" className="nav-link">
                Login
              </Link>
              <Link to="/signup">
                <Button className="signup-button">
                  Începe acum
                </Button>
              </Link>
            </>
          )}
        </div>
      </div>

      <style jsx>{`
        .navbar {
          background: rgba(10, 10, 11, 0.95);
          backdrop-filter: blur(10px);
          border-bottom: 1px solid rgba(220, 38, 38, 0.2);
          padding: 1rem 0;
          position: sticky;
          top: 0;
          z-index: 100;
        }

        .navbar-container {
          max-width: 1400px;
          margin: 0 auto;
          padding: 0 2rem;
          display: flex;
          align-items: center;
          justify-content: space-between;
        }

        .navbar-brand {
          text-decoration: none;
        }

        .brand-title {
          font-size: 1.5rem;
          font-weight: 800;
          color: #fb923c;
          margin: 0;
        }

        .navbar-menu {
          display: flex;
          align-items: center;
          gap: 2rem;
        }

        .premium-badge {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          background: linear-gradient(135deg, #f59e0b 0%, #ea580c 100%);
          padding: 0.5rem 1rem;
          border-radius: 20px;
          font-weight: 600;
          font-size: 0.875rem;
        }

        .crown-icon {
          width: 16px;
          height: 16px;
        }

        .nav-link {
          color: #d1d5db;
          text-decoration: none;
          font-weight: 500;
          transition: color 0.2s;
        }

        .nav-link:hover {
          color: #fb923c;
        }

        .user-menu {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          padding: 0.5rem 1rem;
          background: rgba(251, 146, 60, 0.1);
          border-radius: 10px;
          border: 1px solid rgba(251, 146, 60, 0.2);
        }

        .user-icon {
          width: 20px;
          height: 20px;
          color: #fb923c;
        }

        .user-email {
          color: #d1d5db;
          font-size: 0.875rem;
        }

        .logout-button {
          padding: 0.25rem;
          color: #ef4444;
        }

        .logout-button:hover {
          background: rgba(239, 68, 68, 0.1);
        }

        .signup-button {
          background: linear-gradient(135deg, #dc2626 0%, #ea580c 100%);
          color: white;
          font-weight: 600;
        }

        @media (max-width: 768px) {
          .navbar-container {
            padding: 0 1rem;
          }

          .navbar-menu {
            gap: 1rem;
          }

          .user-email {
            display: none;
          }

          .premium-badge span {
            display: none;
          }
        }
      `}</style>
    </nav>
  );
};

export default Navbar;
