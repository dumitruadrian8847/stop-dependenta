import React from 'react';
import '../styles/PDFGuide.css';

const PDFGuide = () => {
  return (
    <div className="pdf-container">
      {/* COPERTĂ */}
      <div className="pdf-page cover-page">
        <div className="cover-content">
          <h1 className="cover-title">
            Cum ieși<br />
            din dependență
          </h1>
          <div className="cover-subtitle">
            <p>Fără scuze.</p>
            <p>Fără minciuni.</p>
            <p>Fără iluzii.</p>
          </div>
          <div className="cover-description">
            <p className="guide-label">Un ghid real.</p>
            <p className="guide-label">Din viață reală.</p>
          </div>
          <div className="cover-author">
            <p>Adrian</p>
          </div>
        </div>
      </div>

      {/* INTRO */}
      <div className="pdf-page intro-page">
        <div className="page-content">
          <p className="intro-text">Nu am scris ghidul ăsta ca expert.</p>
          <p className="intro-text emphasis">L-am scris ca om care a trecut prin asta.</p>
          
          <div className="intro-list">
            <p className="intro-item">Droguri.</p>
            <p className="intro-item">Jocuri de noroc.</p>
          </div>

          <p className="intro-text">Nu te distrug dintr-o dată.</p>
          <p className="intro-text emphasis">Te distrug încet.</p>
          
          <p className="intro-text spacing-top">
            Și nici nu îți dai seama când ai pierdut tot.
          </p>

          <div className="intro-final">
            <p className="intro-text">Dacă ai ajuns aici…</p>
            <p className="intro-text highlight">înseamnă că știi deja.</p>
            
            <p className="intro-text spacing-top">Și dacă știi…</p>
            <p className="intro-text highlight">înseamnă că încă mai poți să te oprești.</p>
          </div>
        </div>
      </div>

      {/* CAPITOL 1 */}
      <div className="pdf-page chapter-page">
        <div className="page-content">
          <div className="chapter-number">01</div>
          <h2 className="chapter-title">
            Cum începe<br />
            dependența
          </h2>
          
          <p className="chapter-intro">
            Nu începe cu „vreau să îmi distrug viața".
          </p>
          
          <div className="chapter-list">
            <div className="list-item">
              <div className="bullet"></div>
              <p>„doar o dată"</p>
            </div>
            <div className="list-item">
              <div className="bullet"></div>
              <p>„toți fac"</p>
            </div>
            <div className="list-item">
              <div className="bullet"></div>
              <p>„nu mi se întâmplă mie"</p>
            </div>
          </div>
        </div>
      </div>

      {/* CAPITOL 2 */}
      <div className="pdf-page chapter-page">
        <div className="page-content">
          <div className="chapter-number">02</div>
          <h2 className="chapter-title">
            Momentul în care<br />
            pierzi controlul
          </h2>
          
          <div className="chapter-list">
            <div className="list-item">
              <div className="bullet"></div>
              <p>începi să minți</p>
            </div>
            <div className="list-item">
              <div className="bullet"></div>
              <p>ascunzi lucruri</p>
            </div>
            <div className="list-item">
              <div className="bullet"></div>
              <p>promiți și nu te ții</p>
            </div>
            <div className="list-item">
              <div className="bullet"></div>
              <p>te gândești doar la următoarea dată</p>
            </div>
          </div>
        </div>
      </div>

      {/* CAPITOL 3 */}
      <div className="pdf-page chapter-page">
        <div className="page-content">
          <div className="chapter-number">03</div>
          <h2 className="chapter-title">
            Ce îți face<br />
            ție
          </h2>
          
          <div className="chapter-list">
            <div className="list-item">
              <div className="bullet"></div>
              <p>nu mai gândești clar</p>
            </div>
            <div className="list-item">
              <div className="bullet"></div>
              <p>nu mai ai control</p>
            </div>
            <div className="list-item">
              <div className="bullet"></div>
              <p>nu mai ești tu</p>
            </div>
          </div>
        </div>
      </div>

      {/* CAPITOL 4 */}
      <div className="pdf-page chapter-page">
        <div className="page-content">
          <div className="chapter-number">04</div>
          <h2 className="chapter-title">
            Ce le face<br />
            celor din jur
          </h2>
          
          <div className="chapter-list">
            <div className="list-item">
              <div className="bullet"></div>
              <p>suferă în tăcere</p>
            </div>
            <div className="list-item">
              <div className="bullet"></div>
              <p>pierd încrederea</p>
            </div>
            <div className="list-item">
              <div className="bullet"></div>
              <p>nu mai au liniște</p>
            </div>
          </div>
        </div>
      </div>

      {/* CAPITOL 5 */}
      <div className="pdf-page chapter-page">
        <div className="page-content">
          <div className="chapter-number">05</div>
          <h2 className="chapter-title">
            Adevărul<br />
            dur
          </h2>
          
          <div className="truth-content">
            <p className="truth-text">Nu e vina altora.</p>
            <p className="truth-text emphasis">Este responsabilitatea ta.</p>
          </div>
        </div>
      </div>

      {/* CAPITOL 6 */}
      <div className="pdf-page chapter-page">
        <div className="page-content">
          <div className="chapter-number">06</div>
          <h2 className="chapter-title">
            Primul<br />
            pas
          </h2>
          
          <div className="first-step">
            <p className="step-intro">Spune:</p>
            <p className="step-quote">„am o problemă"</p>
          </div>
        </div>
      </div>

      {/* CAPITOL 7 */}
      <div className="pdf-page chapter-page">
        <div className="page-content">
          <div className="chapter-number">07</div>
          <h2 className="chapter-title">
            Cum începi<br />
            să te oprești
          </h2>
          
          <div className="chapter-list">
            <div className="list-item">
              <div className="bullet"></div>
              <p>ai nevoie de oameni</p>
            </div>
            <div className="list-item">
              <div className="bullet"></div>
              <p>sprijin</p>
            </div>
            <div className="list-item">
              <div className="bullet"></div>
              <p>disciplină</p>
            </div>
          </div>
        </div>
      </div>

      {/* CAPITOL 8 */}
      <div className="pdf-page chapter-page">
        <div className="page-content">
          <div className="chapter-number">08</div>
          <h2 className="chapter-title">
            Când<br />
            cazi
          </h2>
          
          <div className="simple-message">
            <p className="message-text">Ridică-te și continuă.</p>
          </div>
        </div>
      </div>

      {/* CAPITOL 9 */}
      <div className="pdf-page chapter-page">
        <div className="page-content">
          <div className="chapter-number">09</div>
          <h2 className="chapter-title">
            De ce<br />
            merită
          </h2>
          
          <div className="chapter-list centered">
            <div className="list-item">
              <p>Pentru tine.</p>
            </div>
            <div className="list-item">
              <p>Pentru familie.</p>
            </div>
            <div className="list-item">
              <p>Pentru copilul tău.</p>
            </div>
          </div>
        </div>
      </div>

      {/* FINAL */}
      <div className="pdf-page final-page">
        <div className="page-content">
          <div className="final-content">
            <p className="final-text">Nu te pierzi doar pe tine.</p>
            <p className="final-text emphasis">Îi pierzi și pe ei.</p>
            
            <div className="final-cta">
              <p className="final-text spacing">Dacă îți pasă…</p>
              <p className="final-text highlight large">oprește-te.</p>
            </div>
          </div>
        </div>
      </div>

      {/* BACK COVER - Contact */}
      <div className="pdf-page back-cover">
        <div className="back-content">
          <p className="back-text">Dacă ai nevoie de ajutor</p>
          <p className="back-contact">0778712589</p>
          <p className="back-subtitle">Poți să suni. Poți să scrii.</p>
          <p className="back-note">Nu ești singur.</p>
        </div>
      </div>
    </div>
  );
};

export default PDFGuide;
