import React from 'react';
import { useLocation } from 'react-router-dom';
import { Contact } from '../components/Contact';
import { usePageMeta } from '../hooks/usePageMeta';

export const ContactPage: React.FC = () => {
  const location = useLocation();
  const state = location.state as { subject?: string } | null;

  usePageMeta(
    'Contact | Build with Mairaj Zafar',
    'Get in touch with Mairaj Zafar for logo design, brand identity, packaging, social media, or website design projects.',
  );

  return (
    <div className="pt-4">
      <Contact prefilledSubject={state?.subject ?? ''} />
    </div>
  );
};
