import React, { useEffect, useState } from 'react';
import { Phone, MessageCircle, Heart, AlertCircle } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card } from '../components/ui/card';
import WhatsAppButton from '../components/WhatsAppButton';
import DownloadPDFButton from '../components/DownloadPDFButton';

const Home = () => {
  const [isVisible, setIsVisible] = useState({});
  const phoneNumber = '0778712589';
  const whatsappNumber = '40778712589';

  useEffect(() => {
    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -100px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          setIsVisible(prev => ({
            ...prev,
            [entry.target.id]: true
          }));
        }
      });
    }, observerOptions);

    document.querySelectorAll('.fade-in-section').forEach(section => {
      observer.observe(section);
    });

    return () => observer.disconnect();
  }, []);

  const openWhatsApp = () => {
    window.open(`https://wa.me/${whatsappNumber}?text=Vreau%20ajutor`, '_blank');
  };

  const callPhone = () => {
    window.location.href = `tel:${phoneNumber}`;
  };

  return (
    <div className="landing-page">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-content">
          <div className="hero-text-container">
            <h1 className="hero-title">
              Te pierzi.<br />
              Îi pierzi.
            </h1>
            <p className="hero-subtitle">
              Dacă îți pasă de ei… oprește-te.
            </p>
            <p className="hero-description">
              Drogurile și jocurile de noroc nu te distrug doar pe tine.<br />
              <span className="highlight-text">Îți distrug familia.</span>
            </p>
            <div className="hero-cta">
              <Button 
                onClick={openWhatsApp}
                className="cta-button primary-cta"
                size="lg"
              >
                <MessageCircle className="button-icon" />
                Vreau ajutor
              </Button>
              <Button 
                onClick={callPhone}
                variant="outline"
                className="cta-button secondary-cta"
                size="lg"
              >
                <Phone className="button-icon" />
                Sună acum
              </Button>
            </div>
          </div>
        </div>
        <div className="hero-overlay"></div>
      </section>

      {/* Realitatea Section */}
      <section id="realitatea" className="section fade-in-section realitate-section">
        <div className="section-container">
          <h2 className="section-title">Nu se întâmplă dintr-o dată.</h2>
          
          <div className="progression-grid">
            <div className="progression-card">
              <div className="progression-number">1</div>
              <h3 className="progression-title">Începe ca distracție</h3>
              <p className="progression-text">Pare nevinovat. "Doar o dată". "Pot să mă opresc când vreau".</p>
            </div>
            
            <div className="progression-card">
              <div className="progression-number">2</div>
              <h3 className="progression-title">Devine obișnuință</h3>
              <p className="progression-text">Mai des. Mai mult. Începi să-ți planifici ziua în jurul ei.</p>
            </div>
            
            <div className="progression-card">
              <div className="progression-number">3</div>
              <h3 className="progression-title">Devine nevoie</h3>
              <p className="progression-text">Nu mai poți fără. Te gândești constant. Nimic altceva nu contează.</p>
            </div>
            
            <div className="progression-card">
              <div className="progression-number">4</div>
              <h3 className="progression-title">Pierzi controlul</h3>
              <p className="progression-text">Nu mai ești tu. Dependența decide pentru tine.</p>
            </div>
          </div>

          <div className="impact-section">
            <h3 className="impact-title">Impact:</h3>
            <div className="impact-grid">
              <div className="impact-item">
                <AlertCircle className="impact-icon" />
                <span>Bani pierduți</span>
              </div>
              <div className="impact-item">
                <AlertCircle className="impact-icon" />
                <span>Minciuni</span>
              </div>
              <div className="impact-item">
                <AlertCircle className="impact-icon" />
                <span>Familie afectată</span>
              </div>
              <div className="impact-item">
                <AlertCircle className="impact-icon" />
                <span>Liniște pierdută</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Droguri vs Jocuri Section */}
      <section id="comparison" className="section fade-in-section comparison-section">
        <div className="section-container">
          <h2 className="section-title">Nu toate dependențele se văd.</h2>
          
          <div className="comparison-grid">
            <Card className="comparison-card left-card">
              <h3 className="comparison-card-title">Droguri</h3>
              <ul className="comparison-list">
                <li>Efect rapid</li>
                <li>Vizibil</li>
                <li>Distrugere directă</li>
              </ul>
            </Card>

            <Card className="comparison-card right-card">
              <h3 className="comparison-card-title">Jocuri de noroc</h3>
              <ul className="comparison-list">
                <li>Lent</li>
                <li>Tăcut</li>
                <li>Distruge în timp</li>
              </ul>
            </Card>
          </div>

          <p className="comparison-result">Rezultatul este același.</p>
        </div>
      </section>

      {/* Ce nu îți spune nimeni Section */}
      <section id="truth" className="section fade-in-section truth-section">
        <div className="section-container">
          <h2 className="section-title">Nu pierzi doar bani.</h2>
          
          <div className="truth-grid">
            <div className="truth-card">
              <Heart className="truth-icon" />
              <h3>Pierzi încrederea</h3>
              <p>Cei dragi nu mai cred în promisiunile tale.</p>
            </div>
            
            <div className="truth-card">
              <Heart className="truth-icon" />
              <h3>Pierzi respectul</h3>
              <p>Al lor. Și mai ales al tău față de tine.</p>
            </div>
            
            <div className="truth-card">
              <Heart className="truth-icon" />
              <h3>Pierzi relațiile</h3>
              <p>Familia se îndepărtează. Prietenii dispar.</p>
            </div>
            
            <div className="truth-card">
              <Heart className="truth-icon" />
              <h3>Te pierzi pe tine</h3>
              <p>Nu mai știi cine ești fără dependență.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Povestea Mea Section */}
      <section id="story" className="section fade-in-section story-section">
        <div className="section-container-narrow">
          <div className="story-content">
            <p className="story-intro">Nu vorbesc din cărți.<br />Vorbesc din viața mea.</p>
            
            <div className="story-text">
              <p>Am 37 de ani și nu am lucruri de care să fiu mândru.</p>
              <p>Nu pentru că am fost un om rău,<br />ci pentru că am lăsat drogurile și jocurile de noroc să mă controleze.</p>
              <p className="story-highlight">Mi-am distrus familia.</p>
              <p>Nu au avut liniște, nu au avut bucurie din partea mea.</p>
              <p>Și totuși… nu m-au lăsat.<br />Au fost lângă mine când eu nu mai puteam.</p>
              <p className="story-pain">Asta doare cel mai tare.</p>
              <p className="story-signature">Eu sunt Adrian.<br />Și asta este realitatea mea.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Moment Section */}
      <section id="moment" className="section fade-in-section moment-section">
        <div className="section-container">
          <div className="moment-content">
            <p className="moment-text">Nu copilul meu era problema.</p>
            <p className="moment-reveal">Eu eram.</p>
          </div>
        </div>
      </section>

      {/* Soluție Section */}
      <section id="solution" className="section fade-in-section solution-section">
        <div className="section-container">
          <h2 className="section-title">Se poate opri.</h2>
          
          <div className="solution-content">
            <p className="solution-text">Nu e ușor.</p>
            <p className="solution-text">Nu e rapid.</p>
            <p className="solution-text emphasis">Dar se poate.</p>
          </div>

          <div className="resources-section">
            <h3 className="resources-title">Resurse disponibile în România:</h3>
            <div className="resources-grid">
              <div className="resource-card">
                <h4>ALIAT</h4>
                <p>Asociația de Luptă Împotriva Alcoolismului și Toxicomaniilor</p>
              </div>
              <div className="resource-card">
                <h4>NAD</h4>
                <p>Agenția Națională Antidrog</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Download PDF Section */}
      <DownloadPDFButton />

      {/* CTA Final Section */}
      <section id="final-cta" className="section fade-in-section final-cta-section">
        <div className="section-container">
          <h2 className="final-cta-title">Nu aștepta să pierzi tot.</h2>
          <p className="final-cta-text">
            Dacă te regăsești în ce ai citit…<br />
            vorbește cu cineva.
          </p>
          
          <div className="final-cta-buttons">
            <Button 
              onClick={openWhatsApp}
              className="cta-button primary-cta large"
              size="lg"
            >
              <MessageCircle className="button-icon" />
              Vreau ajutor
            </Button>
            
            <div className="contact-info">
              <p className="contact-text">sau sună direct:</p>
              <a href={`tel:${phoneNumber}`} className="phone-link">
                <Phone className="phone-icon" />
                {phoneNumber}
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="footer-content">
          <p className="footer-text">
            Dacă tu sau cineva drag ție se confruntă cu dependența, nu ești singur.
          </p>
          <p className="footer-contact">
            Contact: <a href={`tel:${phoneNumber}`}>{phoneNumber}</a>
          </p>
          <p className="footer-note">
            Acest site este bazat pe experiență personală și oferă suport prin contact direct.
          </p>
        </div>
      </footer>

      <WhatsAppButton phoneNumber={whatsappNumber} />
    </div>
  );
};

export default Home;
