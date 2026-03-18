import React, { useEffect, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { CheckCircle, Loader } from 'lucide-react';
import { Button } from '../components/ui/button';

const CheckoutSuccess = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { checkPaymentStatus, refreshUser } = useAuth();
  const [status, setStatus] = useState('checking'); // checking, success, error
  const [message, setMessage] = useState('Verificăm plata...');

  useEffect(() => {
    const sessionId = searchParams.get('session_id');
    
    if (!sessionId) {
      setStatus('error');
      setMessage('Session ID lipsește');
      return;
    }

    const verifyPayment = async () => {
      try {
        // Poll payment status
        let attempts = 0;
        const maxAttempts = 10;
        
        const pollStatus = async () => {
          if (attempts >= maxAttempts) {
            setStatus('error');
            setMessage('Verificarea plății a durat prea mult. Te rog să contactezi suportul.');
            return;
          }

          const paymentStatus = await checkPaymentStatus(sessionId);
          
          if (paymentStatus && paymentStatus.payment_status === 'paid') {
            // Payment successful, refresh user data
            await refreshUser();
            setStatus('success');
            setMessage('Plata a fost confirmată cu succes!');
          } else {
            attempts++;
            setTimeout(pollStatus, 2000); // Check again after 2s
          }
        };

        await pollStatus();
      } catch (error) {
        console.error('Error verifying payment:', error);
        setStatus('error');
        setMessage('A apărut o eroare la verificarea plății.');
      }
    };

    verifyPayment();
  }, [searchParams, checkPaymentStatus, refreshUser]);

  return (
    <div className="checkout-page">
      <div className="checkout-container">
        <div className="checkout-card">
          {status === 'checking' && (
            <>
              <div className="status-icon checking">
                <Loader size={64} className="spinner" />
              </div>
              <h1 className="checkout-title">Verificăm plata...</h1>
              <p className="checkout-message">{message}</p>
            </>
          )}

          {status === 'success' && (
            <>
              <div className="status-icon success">
                <CheckCircle size={64} />
              </div>
              <h1 className="checkout-title">Plată realizată cu succes!</h1>
              <p className="checkout-message">
                Acum ai acces complet la toate cele 9 capitole + PDF descărcabil
              </p>
              <div className="success-features">
                <div className="feature">✓ Toate capitolele deblocate</div>
                <div className="feature">✓ PDF descărcabil</div>
                <div className="feature">✓ Acces pe viață</div>
              </div>
              <Button
                onClick={() => navigate('/capitole')}
                className="action-button"
                size="lg"
              >
                Mergi la Capitole
              </Button>
            </>
          )}

          {status === 'error' && (
            <>
              <div className="status-icon error">
                <span className="error-x">✗</span>
              </div>
              <h1 className="checkout-title">A apărut o problemă</h1>
              <p className="checkout-message">{message}</p>
              <div className="error-actions">
                <Button
                  onClick={() => navigate('/capitole')}
                  className="action-button"
                  variant="outline"
                >
                  Înapoi la Capitole
                </Button>
                <a href="https://wa.me/40778712589" className="contact-link">
                  Contactează Suport
                </a>
              </div>
            </>
          )}
        </div>
      </div>

      <style jsx>{`
        .checkout-page {
          min-height: calc(100vh - 80px);
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 2rem;
          background: radial-gradient(ellipse at center, rgba(220, 38, 38, 0.1) 0%, #000000 70%);
        }

        .checkout-container {
          width: 100%;
          max-width: 600px;
        }

        .checkout-card {
          background: rgba(15, 15, 16, 0.95);
          border: 2px solid rgba(251, 146, 60, 0.3);
          border-radius: 24px;
          padding: 4rem;
          text-align: center;
        }

        .status-icon {
          width: 120px;
          height: 120px;
          margin: 0 auto 2rem;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 50%;
        }

        .status-icon.checking {
          background: rgba(251, 146, 60, 0.1);
          color: #fb923c;
        }

        .status-icon.success {
          background: rgba(16, 185, 129, 0.1);
          color: #10b981;
        }

        .status-icon.error {
          background: rgba(239, 68, 68, 0.1);
          color: #ef4444;
        }

        .spinner {
          animation: spin 1s linear infinite;
        }

        @keyframes spin {
          to { transform: rotate(360deg); }
        }

        .error-x {
          font-size: 4rem;
          font-weight: 700;
        }

        .checkout-title {
          font-size: 2.5rem;
          font-weight: 900;
          color: #ffffff;
          margin-bottom: 1rem;
        }

        .checkout-message {
          font-size: 1.2rem;
          color: #d1d5db;
          line-height: 1.7;
          margin-bottom: 2rem;
        }

        .success-features {
          display: flex;
          flex-direction: column;
          gap: 1rem;
          margin-bottom: 3rem;
          padding: 2rem;
          background: rgba(16, 185, 129, 0.1);
          border-radius: 12px;
          border: 1px solid rgba(16, 185, 129, 0.2);
        }

        .feature {
          font-size: 1.1rem;
          color: #10b981;
          font-weight: 600;
        }

        .action-button {
          background: linear-gradient(135deg, #dc2626 0%, #ea580c 100%);
          padding: 1.5rem 3rem;
          font-size: 1.2rem;
          font-weight: 700;
        }

        .error-actions {
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }

        .contact-link {
          color: #fb923c;
          font-weight: 600;
          text-decoration: none;
        }

        .contact-link:hover {
          text-decoration: underline;
        }

        @media (max-width: 640px) {
          .checkout-card {
            padding: 2rem;
          }

          .checkout-title {
            font-size: 2rem;
          }
        }
      `}</style>
    </div>
  );
};

export default CheckoutSuccess;
