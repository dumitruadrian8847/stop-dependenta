import React from 'react';
import { useNavigate } from 'react-router-dom';
import { XCircle } from 'lucide-react';
import { Button } from '../components/ui/button';

const CheckoutCancel = () => {
  const navigate = useNavigate();

  return (
    <div className="checkout-page">
      <div className="checkout-container">
        <div className="checkout-card">
          <div className="status-icon cancel">
            <XCircle size={64} />
          </div>
          
          <h1 className="checkout-title">Plata a fost anulată</h1>
          <p className="checkout-message">
            Nu s-a efectuat nicio plată. Poți încerca din nou oricând.
          </p>

          <div className="actions">
            <Button
              onClick={() => navigate('/capitole')}
              className="action-button primary"
              size="lg"
            >
              Înapoi la Capitole
            </Button>
            
            <Button
              onClick={() => navigate('/')}
              variant="outline"
              className="action-button secondary"
              size="lg"
            >
              Mergi la Homepage
            </Button>
          </div>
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

        .status-icon.cancel {
          background: rgba(239, 68, 68, 0.1);
          color: #ef4444;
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
          margin-bottom: 3rem;
        }

        .actions {
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }

        .action-button {
          width: 100%;
          padding: 1.5rem;
          font-size: 1.1rem;
          font-weight: 700;
        }

        .action-button.primary {
          background: linear-gradient(135deg, #dc2626 0%, #ea580c 100%);
        }

        .action-button.secondary {
          color: #fb923c;
          border-color: #fb923c;
        }

        .action-button.secondary:hover {
          background: rgba(251, 146, 60, 0.1);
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

export default CheckoutCancel;
