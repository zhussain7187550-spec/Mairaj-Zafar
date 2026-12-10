import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Process } from '../components/Process';
import { Services } from '../components/Services';
import { usePageMeta } from '../hooks/usePageMeta';

export const ServicesPage: React.FC = () => {
  const navigate = useNavigate();

  usePageMeta(
    'Services | Build with Mairaj Zafar',
    'Explore graphic and website design services by Mairaj Zafar: Logo Design, Website Design, Social Media Design, Print Design, and Visual Identity.',
  );

  return (
    <div className="pt-4">
      <Services
        onSelectServiceForInquiry={(title) =>
          navigate('/contact', { state: { subject: `${title} Inquiry` } })
        }
      />
      <Process />
    </div>
  );
};
