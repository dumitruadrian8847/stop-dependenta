import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { Lock, ArrowLeft, Crown } from 'lucide-react';
import { Button } from '../components/ui/button';
import chaptersData from '../data/chaptersData';

const ChapterView = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { hasChapterAccess, createCheckout, user } = useAuth();
  const [loading, setLoading] = useState(false);

  const chapterId = parseInt(id);
  const chapter = chaptersData.find(ch => ch.id === chapterId);
  const hasAccess = hasChapterAccess(chapterId);

  if (!chapter) {
    return <div>Capitol negăsit</div>;
  }

  const handleUpgrade = async () => {
    setLoading(true);
    const result = await createCheckout();
    
    if (result.success) {
      window.location.href = result.url;
    } else {
      alert(result.error);
      setLoading(false);
    }
  };

  // Split content into lines for display
  const displayContent = hasAccess ? chapter.fullContent : chapter.preview;
  const contentLines = displayContent.split('\n');

  return (
    <div className="chapter-view">
      {/* Header */}
      <div className="chapter-view-header">
        <Button
          onClick={() => navigate('/capitole')}
          variant="ghost"
          className="back-button"
        >
          <ArrowLeft size={20} />
          Înapoi la Capitole
        </Button>

        {user?.is_premium && (
          <div className="premium-indicator">
            <Crown size={18} />
            <span>Premium</span>
          </div>
        )}
      </div>

      {/* Chapter Content */}
      <div className="chapter-content-container">
        <div className="chapter-content">
          {/* Chapter Header */}
          <div className="content-header">
            <div className="chapter-meta">
              Capitolul {chapter.id}
            </div>
            <h1 className="content-title">{chapter.title}</h1>
            <p className="content-subtitle">{chapter.subtitle}</p>
          </div>

          {/* Chapter Text */}
          <div className="content-text">
            {contentLines.map((line, index) => {
              if (line.trim() === '') {
                return <div key={index} className="line-space"></div>;
              }
              
              if (line.startsWith('•')) {
                return (
                  <div key={index} className="bullet-line">
                    <span className="bullet">•</span>
                    <span>{line.substring(1).trim()}</span>
                  </div>
                );
              }

              return (
                <p key={index} className="content-line">
                  {line}
                </p>
              );
            })}
          </div>

          {/* Paywall */}
          {!hasAccess && (
            <div className="paywall-overlay">
              <div className="paywall-content">
                <div className="paywall-icon">
                  <Lock size={48} />
                </div>
                <h3 className="paywall-title">
                  Continuarea este blocată
                </h3>
                <p className="paywall-description">
                  Deblochează toate cele 9 capitole + PDF descărcabil
                </p>
                <div className="paywall-price">
                  <span className="price-amount">29</span>
                  <span className="price-currency">RON</span>
                </div>
                <p className="paywall-note">Plată unică. Acces pe viață.</p>
                <Button
                  onClick={handleUpgrade}
                  className="paywall-button"
                  size="lg"
                  disabled={loading}
                >
                  {loading ? 'Se încarcă...' : 'Deblochează toate capitolele'}
                </Button>
                <p className="paywall-secure">🔒 Plată securizată prin Stripe</p>
              </div>
            </div>
          )}
        </div>
      </div>

      <style jsx>{`
        .chapter-view {
          min-height: calc(100vh - 80px);
          background: #000000;
          padding-bottom: 4rem;
        }

        .chapter-view-header {
          background: rgba(10, 10, 11, 0.8);
          backdrop-filter: blur(10px);
          padding: 1.5rem 2rem;
          border-bottom: 1px solid rgba(251, 146, 60, 0.2);
          display: flex;
          align-items: center;
          justify-content: space-between;
          position: sticky;
          top: 80px;
          z-index: 50;
        }

        .back-button {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          color: #d1d5db;
          font-weight: 600;
        }

        .back-button:hover {
          color: #fb923c;
        }

        .premium-indicator {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          background: linear-gradient(135deg, #f59e0b 0%, #ea580c 100%);
          padding: 0.5rem 1rem;
          border-radius: 20px;
          font-weight: 600;
          font-size: 0.875rem;
        }

        .chapter-content-container {
          max-width: 900px;
          margin: 0 auto;
          padding: 4rem 2rem;
        }

        .chapter-content {
          position: relative;
        }

        .content-header {
          margin-bottom: 3rem;
          text-align: center;
        }

        .chapter-meta {
          font-size: 0.95rem;
          font-weight: 700;
          color: #fb923c;
          text-transform: uppercase;
          letter-spacing: 0.1em;
          margin-bottom: 1rem;
        }

        .content-title {
          font-size: clamp(2.5rem, 6vw, 4rem);
          font-weight: 900;
          color: #ffffff;
          line-height: 1.2;
          margin-bottom: 1rem;
        }

        .content-subtitle {
          font-size: clamp(1.2rem, 3vw, 1.6rem);
          color: #d1d5db;
          font-weight: 300;
          font-style: italic;
        }

        .content-text {
          font-size: 1.3rem;
          line-height: 2;
          color: #d1d5db;
          position: relative;
        }

        .content-line {
          margin-bottom: 1.5rem;
        }

        .line-space {
          height: 2rem;
        }

        .bullet-line {
          display: flex;
          gap: 1rem;
          margin-bottom: 1rem;
          padding-left: 1rem;
        }

        .bullet {
          color: #fb923c;
          font-weight: 700;
          font-size: 1.5rem;
        }

        /* Paywall Overlay */
        .paywall-overlay {
          position: absolute;
          bottom: 0;
          left: 0;
          right: 0;
          height: 500px;
          background: linear-gradient(
            to bottom,
            transparent 0%,
            rgba(0, 0, 0, 0.8) 20%,
            #000000 40%
          );
          display: flex;
          align-items: flex-end;
          justify-content: center;
          padding-bottom: 3rem;
        }

        .paywall-content {
          background: rgba(15, 15, 16, 0.95);
          border: 2px solid #fb923c;
          border-radius: 24px;
          padding: 3rem;
          max-width: 600px;
          text-align: center;
          box-shadow: 0 20px 60px rgba(251, 146, 60, 0.3);
        }

        .paywall-icon {
          width: 80px;
          height: 80px;
          margin: 0 auto 2rem;
          display: flex;
          align-items: center;
          justify-content: center;
          background: linear-gradient(135deg, #dc2626 0%, #ea580c 100%);
          border-radius: 50%;
          color: white;
        }

        .paywall-title {
          font-size: 2rem;
          font-weight: 800;
          color: #ffffff;
          margin-bottom: 1rem;
        }

        .paywall-description {
          font-size: 1.1rem;
          color: #d1d5db;
          margin-bottom: 2rem;
        }

        .paywall-price {
          display: flex;
          align-items: baseline;
          justify-content: center;
          gap: 0.5rem;
          margin-bottom: 1rem;
        }

        .price-amount {
          font-size: 4rem;
          font-weight: 900;
          color: #fb923c;
        }

        .price-currency {
          font-size: 1.5rem;
          font-weight: 600;
          color: #ef4444;
        }

        .paywall-note {
          font-size: 0.95rem;
          color: #9ca3af;
          margin-bottom: 2rem;
        }

        .paywall-button {
          width: 100%;
          background: linear-gradient(135deg, #dc2626 0%, #ea580c 100%);
          padding: 1.5rem;
          font-size: 1.2rem;
          font-weight: 700;
          margin-bottom: 1rem;
        }

        .paywall-secure {
          font-size: 0.9rem;
          color: #9ca3af;
        }

        @media (max-width: 768px) {
          .chapter-content-container {
            padding: 2rem 1rem;
          }

          .content-text {
            font-size: 1.1rem;
          }

          .paywall-content {
            padding: 2rem;
          }
        }
      `}</style>
    </div>
  );
};

export default ChapterView;
