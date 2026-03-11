import React from 'react';
import { PhoneCall } from 'lucide-react';

const FloatingCTA = () => {
  return (
    <a href="tel:5550198" className="floating-cta" aria-label="Call Now" title="Call Now">
      <PhoneCall size={24} color="var(--clr-light)" />
    </a>
  );
};

export default FloatingCTA;
