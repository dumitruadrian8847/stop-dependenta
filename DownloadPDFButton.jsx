import React from 'react';
import { Download, FileText } from 'lucide-react';
import { Button } from '../components/ui/button';
import { useNavigate } from 'react-router-dom';
import html2pdf from 'html2pdf.js';

const DownloadPDFButton = () => {
  const navigate = useNavigate();

  const handleViewGuide = () => {
    navigate('/ghid-pdf');
  };

  const handleDownloadPDF = async () => {
    try {
      // Navighează către pagina PDF
      navigate('/ghid-pdf');
      
      // Așteaptă ca pagina să se încarce
      setTimeout(async () => {
        const element = document.querySelector('.pdf-container');
        
        if (!element) {
          console.error('PDF container not found');
          return;
        }

        const opt = {
          margin: 0,
          filename: 'ghid-dependenta-adrian.pdf',
          image: { type: 'jpeg', quality: 0.98 },
          html2canvas: { 
            scale: 2,
            useCORS: true,
            letterRendering: true,
            backgroundColor: '#000000'
          },
          jsPDF: { 
            unit: 'mm', 
            format: 'a4', 
            orientation: 'portrait',
            compress: true
          },
          pagebreak: { mode: ['avoid-all', 'css', 'legacy'] }
        };

        await html2pdf().set(opt).from(element).save();
        
        // Revino la pagina principală după download
        setTimeout(() => {
          navigate('/');
        }, 1000);
        
      }, 1500);
      
    } catch (error) {
      console.error('Error generating PDF:', error);
      alert('A apărut o eroare la generarea PDF-ului. Te rog să încerci din nou.');
    }
  };

  return (
    <div className="pdf-download-section">
      <div className="pdf-download-container">
        <div className="pdf-info">
          <FileText className="pdf-icon" />
          <div className="pdf-details">
            <h3 className="pdf-title">Ghid complet: Cum ieși din dependență</h3>
            <p className="pdf-description">
              9 capitole · Format PDF · Citire pe telefon · Bazat pe experiență reală
            </p>
          </div>
        </div>
        
        <div className="pdf-actions">
          <Button
            onClick={handleViewGuide}
            className="pdf-button view-button"
            variant="outline"
          >
            <FileText className="button-icon" />
            Vizualizează
          </Button>
          
          <Button
            onClick={handleDownloadPDF}
            className="pdf-button download-button"
          >
            <Download className="button-icon" />
            Descarcă PDF
          </Button>
        </div>
      </div>
      
      <style jsx>{`
        .pdf-download-section {
          width: 100%;
          padding: 4rem 2rem;
          background: rgba(234, 88, 12, 0.05);
          border-top: 1px solid rgba(234, 88, 12, 0.2);
          border-bottom: 1px solid rgba(234, 88, 12, 0.2);
        }
        
        .pdf-download-container {
          max-width: 1000px;
          margin: 0 auto;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 2rem;
          flex-wrap: wrap;
        }
        
        .pdf-info {
          display: flex;
          align-items: center;
          gap: 1.5rem;
          flex: 1;
          min-width: 300px;
        }
        
        .pdf-icon {
          width: 64px;
          height: 64px;
          color: #fb923c;
          flex-shrink: 0;
        }
        
        .pdf-details {
          flex: 1;
        }
        
        .pdf-title {
          font-size: 1.5rem;
          font-weight: 700;
          color: #ffffff;
          margin-bottom: 0.5rem;
        }
        
        .pdf-description {
          font-size: 1rem;
          color: #9ca3af;
          line-height: 1.5;
        }
        
        .pdf-actions {
          display: flex;
          gap: 1rem;
          flex-wrap: wrap;
        }
        
        .pdf-button {
          display: inline-flex;
          align-items: center;
          gap: 0.75rem;
          padding: 1rem 2rem;
          font-size: 1rem;
          font-weight: 600;
          border-radius: 8px;
          transition: all 0.2s;
        }
        
        .view-button {
          background: transparent;
          color: #fb923c;
          border: 2px solid #fb923c;
        }
        
        .view-button:hover {
          background: rgba(251, 146, 60, 0.1);
          border-color: #f97316;
          color: #f97316;
        }
        
        .download-button {
          background: linear-gradient(135deg, #dc2626 0%, #ea580c 100%);
          color: white;
          border: none;
        }
        
        .download-button:hover {
          background: linear-gradient(135deg, #b91c1c 0%, #c2410c 100%);
          transform: translateY(-2px);
        }
        
        @media (max-width: 768px) {
          .pdf-download-container {
            flex-direction: column;
            align-items: flex-start;
          }
          
          .pdf-actions {
            width: 100%;
          }
          
          .pdf-button {
            flex: 1;
            justify-content: center;
          }
        }
      `}</style>
    </div>
  );
};

export default DownloadPDFButton;
