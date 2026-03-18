import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { Lock, Unlock, Clock, Crown } from 'lucide-react';
import { Button } from '../components/ui/button';
import chaptersData from '../data/chaptersData';

const ChaptersPage = () => {
  const navigate = useNavigate();
  const { user, hasChapterAccess, createCheckout } = useAuth();
  const [loading, setLoading] = React.useState(false);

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

  const handleChapterClick = (chapterId) => {
    navigate(`/capitol/${chapterId}`);
  };

  const unlockedCount = chaptersData.filter(ch => hasChapterAccess(ch.id)).length;

  return (
    <div className="chapters-page">
      {/* Header */}
      <div className="chapters-header">
        <div className="header-content">
          <h1 className="chapters-title">Toate Capitolele</h1>
          <p className="chapters-subtitle">
            {user?.is_premium ? (
              <span className="premium-text">
                <Crown size={20} /> Ai acces complet la toate capitolele
              </span>
            ) : (
              `Ai deblocat ${unlockedCount} din ${chaptersData.length} capitole`
            )}
          </p>
        </div>

        {!user?.is_premium && (
          <Button
            onClick={handleUpgrade}
            className="upgrade-button-header"
            disabled={loading}
          >
            {loading ? 'Se încarcă...' : 'Deblochează Toate - 29 RON'}
          </Button>
        )}
      </div>

      {/* Chapters Grid */}
      <div className="chapters-container">
        <div className="chapters-grid">
          {chaptersData.map((chapter) => {
            const hasAccess = hasChapterAccess(chapter.id);
            const isLocked = !hasAccess;

            return (
              <div
                key={chapter.id}
                className={`chapter-card ${isLocked ? 'locked' : 'unlocked'}`}
                onClick={() => handleChapterClick(chapter.id)}
              >
                <div className="chapter-header">
                  <div className="chapter-number">
                    Capitolul {chapter.id}
                  </div>
                  <div className="chapter-status">
                    {isLocked ? (
                      <Lock size={20} className="lock-icon" />
                    ) : (
                      <Unlock size={20} className="unlock-icon" />
                    )}
                  </div>
                </div>

                <h3 className="chapter-title">{chapter.title}</h3>
                <p className="chapter-subtitle">{chapter.subtitle}</p>

                <div className="chapter-footer">
                  <div className="chapter-duration">
                    <Clock size={16} />
                    <span>{chapter.duration}</span>
                  </div>
                  
                  {chapter.isFree && (
                    <span className="free-badge">GRATUIT</span>
                  )}
                  
                  {isLocked && (
                    <span className="locked-badge">BLOCAT</span>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Upgrade CTA Bottom */}
        {!user?.is_premium && (
          <div className="upgrade-cta-bottom">
            <div className="upgrade-content">
              <h3>Deblochează toate capitolele</h3>
              <p>Acces instant la întregul ghid + PDF descărcabil</p>
              <Button
                onClick={handleUpgrade}
                className="upgrade-button-large"
                disabled={loading}
              >
                Deblochează acum - 29 RON
              </Button>
            </div>
          </div>
        )}
      </div>

      <style jsx>{`
        .chapters-page {
          min-height: calc(100vh - 80px);
          background: #000000;
          padding-bottom: 4rem;
        }

        .chapters-header {
          background: linear-gradient(180deg, #0a0a0b 0%, transparent 100%);
          padding: 3rem 2rem;
          border-bottom: 1px solid rgba(251, 146, 60, 0.2);
          display: flex;
          align-items: center;
          justify-content: space-between;
          flex-wrap: wrap;
          gap: 2rem;
        }

        .header-content {
          flex: 1;
          min-width: 300px;
        }

        .chapters-title {
          font-size: clamp(2.5rem, 5vw, 3.5rem);
          font-weight: 900;
          color: #ffffff;
          margin-bottom: 0.5rem;
        }

        .chapters-subtitle {
          font-size: 1.1rem;
          color: #9ca3af;
        }

        .premium-text {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          color: #fb923c;
          font-weight: 600;
        }

        .upgrade-button-header {
          background: linear-gradient(135deg, #dc2626 0%, #ea580c 100%);
          padding: 1.25rem 2.5rem;
          font-size: 1.1rem;
          font-weight: 700;
          white-space: nowrap;
        }

        .chapters-container {
          max-width: 1400px;
          margin: 0 auto;
          padding: 3rem 2rem;
        }

        .chapters-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(350px, 1fr));
          gap: 2rem;
          margin-bottom: 4rem;
        }

        .chapter-card {
          background: rgba(15, 15, 16, 0.9);
          border: 2px solid rgba(75, 85, 99, 0.3);
          border-radius: 20px;
          padding: 2rem;
          cursor: pointer;
          transition: all 0.3s;
        }

        .chapter-card:hover {
          transform: translateY(-5px);
          border-color: rgba(251, 146, 60, 0.5);
          box-shadow: 0 10px 30px rgba(251, 146, 60, 0.2);
        }

        .chapter-card.locked {
          opacity: 0.7;
        }

        .chapter-card.unlocked {
          border-color: rgba(251, 146, 60, 0.4);
        }

        .chapter-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 1.5rem;
        }

        .chapter-number {
          font-size: 0.9rem;
          font-weight: 700;
          color: #fb923c;
          text-transform: uppercase;
          letter-spacing: 0.05em;
        }

        .chapter-status {
          display: flex;
          align-items: center;
        }

        .lock-icon {
          color: #ef4444;
        }

        .unlock-icon {
          color: #10b981;
        }

        .chapter-title {
          font-size: 1.8rem;
          font-weight: 800;
          color: #ffffff;
          margin-bottom: 0.75rem;
          line-height: 1.3;
        }

        .chapter-subtitle {
          font-size: 1rem;
          color: #9ca3af;
          line-height: 1.6;
          margin-bottom: 1.5rem;
        }

        .chapter-footer {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding-top: 1.5rem;
          border-top: 1px solid rgba(75, 85, 99, 0.3);
        }

        .chapter-duration {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          font-size: 0.9rem;
          color: #9ca3af;
        }

        .free-badge {
          background: linear-gradient(135deg, #10b981 0%, #059669 100%);
          color: white;
          padding: 0.375rem 0.75rem;
          border-radius: 6px;
          font-size: 0.75rem;
          font-weight: 700;
          text-transform: uppercase;
        }

        .locked-badge {
          background: rgba(239, 68, 68, 0.2);
          color: #ef4444;
          border: 1px solid #ef4444;
          padding: 0.375rem 0.75rem;
          border-radius: 6px;
          font-size: 0.75rem;
          font-weight: 700;
          text-transform: uppercase;
        }

        .upgrade-cta-bottom {
          background: linear-gradient(135deg, rgba(220, 38, 38, 0.1) 0%, rgba(234, 88, 12, 0.1) 100%);
          border: 2px solid rgba(251, 146, 60, 0.3);
          border-radius: 24px;
          padding: 3rem;
          text-align: center;
          margin-top: 3rem;
        }

        .upgrade-content h3 {
          font-size: 2rem;
          font-weight: 800;
          color: #ffffff;
          margin-bottom: 1rem;
        }

        .upgrade-content p {
          font-size: 1.1rem;
          color: #d1d5db;
          margin-bottom: 2rem;
        }

        .upgrade-button-large {
          background: linear-gradient(135deg, #dc2626 0%, #ea580c 100%);
          padding: 1.5rem 3rem;
          font-size: 1.3rem;
          font-weight: 700;
        }

        @media (max-width: 768px) {
          .chapters-grid {
            grid-template-columns: 1fr;
          }

          .chapters-header {
            flex-direction: column;
            align-items: flex-start;
          }

          .upgrade-button-header {
            width: 100%;
          }

          .upgrade-cta-bottom {
            padding: 2rem;
          }
        }
      `}</style>
    </div>
  );
};

export default ChaptersPage;
