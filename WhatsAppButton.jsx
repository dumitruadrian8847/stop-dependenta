import React, { useState, useEffect } from 'react';
import { MessageCircle } from 'lucide-react';
import { Button } from './ui/button';

const WhatsAppButton = ({ phoneNumber }) => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => {
      if (window.scrollY > 300) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener('scroll', toggleVisibility);
    return () => window.removeEventListener('scroll', toggleVisibility);
  }, []);

  const openWhatsApp = () => {
    window.open(`https://wa.me/${phoneNumber}?text=Vreau%20ajutor`, '_blank');
  };

  return (
    <div className={`whatsapp-floating ${isVisible ? 'visible' : ''}`}>
      <Button
        onClick={openWhatsApp}
        className="whatsapp-button"
        size="lg"
        aria-label="Contactează pe WhatsApp"
      >
        <MessageCircle className="whatsapp-icon" />
        <span className="whatsapp-text">Vreau ajutor</span>
      </Button>
    </div>
  );
};

export default WhatsAppButton;
