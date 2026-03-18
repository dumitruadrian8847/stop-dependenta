import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { BookOpen, Lock, Unlock, Download, Check } from 'lucide-react';
import { Button } from '../components/ui/button';

const HomePage = () => {
  const navigate = useNavigate();
  const { user } = useAuth();

  const handleGetStarted = () => {
    if (user) {
      navigate('/capitole');
    } else {
      navigate('/signup');
    }
  };

  return (
    <div className="homepage">
      {/* Hero Section */}
      <section className="hero-landing">
        <div className="hero-content-landing">
          <h1 className="hero-title-landing">
            Cum ieși<br />
            din dependență
          </h1>
          <p className="hero-subtitle-landing">
            Fără scuze. Fără minciuni. Fără iluzii.
          </p>
          <p className="hero-description-landing">
            Un ghid real, bazat pe experiență personală.<br />
            Pentru cei care vor să se oprească și pentru familiile lor.
          </p>
          
          <Button
            onClick={handleGetStarted}
            className="hero-cta-landing"
            size="lg"
          >
            <BookOpen className="button-icon" />
            {user ? 'Mergi la Capitole' : 'Începe Acum Gratuit'}
          </Button>
        </div>
      </section>

      {/* What You Get Section */}
      <section className="features-section">
        <div className="features-container">
          <h2 className="features-title">Ce vei primi</h2>
          
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon">
                <BookOpen size={32} />
              </div>
              <h3>9 Capitole Complete</h3>
              <p>De la cum începe dependența până la cum ieși din ea. Fiecare capitol bazat pe experiență reală.</p>
            </div>

            <div className="feature-card">
              <div className="feature-icon">
                <Unlock size={32} />
              </div>
              <h3>Capitol 1 Gratuit</h3>
              <p>Descoperă cum începe totul. Fără card, fără obligații. Vezi dacă ghidul este pentru tine.</p>
            </div>

            <div className="feature-card">
              <div className="feature-icon">
                <Download size={32} />
              </div>
              <h3>PDF Descărcabil</h3>
              <p>După achiziție, descarcă ghidul complet în format PDF. Citește offline, oricând.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="pricing-section">
        <div className="pricing-container">
          <div className="pricing-card">
            <div className="pricing-header">
              <h3 className="pricing-title">Acces Complet</h3>
              <div className="pricing-price">
                <span className="price-amount">29</span>
                <span className="price-currency">RON</span>
              </div>
              <p className="pricing-subtitle">Plată unică. Acces pe viață.</p>
            </div>

            <div className="pricing-features">
              <div className="pricing-feature">
                <Check className="check-icon" />
                <span>Capitol 1 GRATUIT (preview)</span>
              </div>
              <div className="pricing-feature">
                <Check className="check-icon" />
                <span>Toate cele 9 capitole</span>
              </div>
              <div className="pricing-feature">
                <Check className="check-icon" />
                <span>PDF descărcabil</span>
              </div>
              <div className="pricing-feature">
                <Check className="check-icon" />
                <span>Acces instant după plată</span>
              </div>
              <div className="pricing-feature">
                <Check className="check-icon" />
                <span>Actualizări gratuite</span>
              </div>
            </div>

            <Button
              onClick={handleGetStarted}
              className="pricing-cta"
              size="lg"
            >
              {user ? 'Mergi la Capitole' : 'Începe cu Capitol 1 Gratuit'}
            </Button>
          </div>
        </div>
      </section>

      {/* CTA Final */}
      <section className="final-cta-landing">
        <div className="final-cta-content">
          <h2 className="final-cta-title">Nu te pierzi doar pe tine.</h2>
          <p className="final-cta-text">Îi pierzi și pe ei.</p>
          <p className="final-cta-sub">Dacă îți pasă… oprește-te.</p>
          
          <Button
            onClick={handleGetStarted}
            className="final-cta-button"
            size="lg"
          >
            Începe Acum
          </Button>
        </div>
      </section>

      <style jsx>{`
        .homepage {
          min-height: 100vh;
          background: #000000;
        }

        /* Hero */
        .hero-landing {
          min-height: 90vh;
          display: flex;
          align-items: center;
          justify-content: center;
          background: radial-gradient(ellipse at center, rgba(220, 38, 38, 0.15) 0%, transparent 70%);
          padding: 2rem;
        }

        .hero-content-landing {
          max-width: 900px;
          text-align: center;
        }

        .hero-title-landing {
          font-size: clamp(3.5rem, 10vw, 6rem);
          font-weight: 900;
          line-height: 1.1;
          margin-bottom: 2rem;
          color: #ffffff;
        }

        .hero-subtitle-landing {
          font-size: clamp(1.5rem, 4vw, 2rem);
          color: #ef4444;
          font-weight: 600;
          margin-bottom: 2rem;
        }

        .hero-description-landing {
          font-size: clamp(1.1rem, 2.5vw, 1.4rem);
          color: #d1d5db;
          line-height: 1.8;
          margin-bottom: 3rem;
        }

        .hero-cta-landing {
          background: linear-gradient(135deg, #dc2626 0%, #ea580c 100%);
          padding: 1.5rem 3rem;
          font-size: 1.2rem;
          font-weight: 700;
        }

        /* Features */
        .features-section {
          padding: 6rem 2rem;
          background: linear-gradient(180deg, #000000 0%, #0f0505 100%);
        }

        .features-container {
          max-width: 1200px;
          margin: 0 auto;
        }

        .features-title {
          font-size: clamp(2.5rem, 5vw, 3.5rem);
          font-weight: 800;
          text-align: center;
          margin-bottom: 4rem;
          color: #ffffff;
        }

        .features-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
          gap: 2.5rem;
        }

        .feature-card {
          background: rgba(15, 15, 16, 0.8);
          border: 1px solid rgba(251, 146, 60, 0.2);
          border-radius: 20px;
          padding: 3rem;
          text-align: center;
          transition: transform 0.3s, border-color 0.3s;
        }

        .feature-card:hover {
          transform: translateY(-8px);
          border-color: rgba(251, 146, 60, 0.5);
        }

        .feature-icon {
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

        .feature-card h3 {
          font-size: 1.8rem;
          font-weight: 700;
          margin-bottom: 1rem;
          color: #fb923c;
        }

        .feature-card p {
          font-size: 1.1rem;
          line-height: 1.7;
          color: #9ca3af;
        }

        /* Pricing */
        .pricing-section {
          padding: 6rem 2rem;
          background: #000000;
        }

        .pricing-container {
          max-width: 600px;
          margin: 0 auto;
        }

        .pricing-card {
          background: rgba(15, 15, 16, 0.9);
          border: 2px solid #fb923c;
          border-radius: 24px;
          padding: 3rem;
          box-shadow: 0 20px 60px rgba(251, 146, 60, 0.2);
        }

        .pricing-header {
          text-align: center;
          margin-bottom: 3rem;
          padding-bottom: 2rem;
          border-bottom: 1px solid rgba(251, 146, 60, 0.2);
        }

        .pricing-title {
          font-size: 2rem;
          font-weight: 700;
          color: #fb923c;
          margin-bottom: 1.5rem;
        }

        .pricing-price {
          display: flex;
          align-items: baseline;
          justify-content: center;
          gap: 0.5rem;
          margin-bottom: 1rem;
        }

        .price-amount {
          font-size: 5rem;
          font-weight: 900;
          color: #ffffff;
        }

        .price-currency {
          font-size: 2rem;
          font-weight: 600;
          color: #ef4444;
        }

        .pricing-subtitle {
          font-size: 1.1rem;
          color: #9ca3af;
        }

        .pricing-features {
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
          margin-bottom: 3rem;
        }

        .pricing-feature {
          display: flex;
          align-items: center;
          gap: 1rem;
          font-size: 1.1rem;
          color: #d1d5db;
        }

        .check-icon {
          width: 24px;
          height: 24px;
          color: #10b981;
          flex-shrink: 0;
        }

        .pricing-cta {
          width: 100%;
          background: linear-gradient(135deg, #dc2626 0%, #ea580c 100%);
          padding: 1.5rem;
          font-size: 1.2rem;
          font-weight: 700;
        }

        /* Final CTA */
        .final-cta-landing {
          padding: 8rem 2rem;
          background: radial-gradient(ellipse at center, rgba(220, 38, 38, 0.15) 0%, transparent 70%);
          text-align: center;
        }

        .final-cta-content {
          max-width: 800px;
          margin: 0 auto;
        }

        .final-cta-title {
          font-size: clamp(2.5rem, 6vw, 4rem);
          font-weight: 900;
          margin-bottom: 2rem;
          color: #ffffff;
        }

        .final-cta-text {
          font-size: clamp(2rem, 5vw, 3rem);
          font-weight: 700;
          color: #ef4444;
          margin-bottom: 1rem;
        }

        .final-cta-sub {
          font-size: clamp(1.5rem, 3vw, 2rem);
          color: #d1d5db;
          margin-bottom: 3rem;
        }

        .final-cta-button {
          background: linear-gradient(135deg, #dc2626 0%, #ea580c 100%);
          padding: 1.5rem 4rem;
          font-size: 1.3rem;
          font-weight: 700;
        }

        @media (max-width: 768px) {
          .features-grid {
            grid-template-columns: 1fr;
          }

          .pricing-card {
            padding: 2rem;
          }
        }
      `}</style>
    </div>
  );
};

export default HomePage;
