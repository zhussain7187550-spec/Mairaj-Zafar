import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Portfolio } from '../components/Portfolio';
import { usePageMeta } from '../hooks/usePageMeta';

export const PortfolioPage: React.FC = () => {
  const navigate = useNavigate();

  usePageMeta(
    'Portfolio | Build with Mairaj Zafar',
    'Browse the complete design portfolio of Mairaj Zafar: Logo Design, Brand Identity, Website Design, Packaging Design, Social Media, and Print Media.',
  );

  return (
    <div className="pt-4">
      <Portfolio
        showFiltersByDefault
        onRequestSimilarProject={(title) =>
          navigate('/contact', { state: { subject: `Similar to: ${title}` } })
        }
      />
    </div>
  );
};
