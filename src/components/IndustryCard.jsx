import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { cardRevealVariants } from '../animations/motionVariants';
import { useUI } from '../context/UIContext';
import { useLanguage } from '../i18n/LanguageContext';
import SafeImage from './SafeImage';
import './IndustryCard.css';

export default function IndustryCard({ industry }) {
  const cardRef = useRef(null);
  const { prefersReducedMotion } = useUI();
  const { getIndustryCopy } = useLanguage();
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, mx: 50, my: 50, active: false });

  const copy = getIndustryCopy(industry);

  const handleMouseMove = (event) => {
    if (prefersReducedMotion || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const px = Math.max(0, Math.min(1, (event.clientX - rect.left) / rect.width));
    const py = Math.max(0, Math.min(1, (event.clientY - rect.top) / rect.height));
    setTilt({
      rx: (0.5 - py) * 7.5,
      ry: (px - 0.5) * 9,
      mx: px * 100,
      my: py * 100,
      active: true,
    });
  };

  const handleMouseLeave = () => {
    setTilt({ rx: 0, ry: 0, mx: 50, my: 50, active: false });
  };

  const interactiveStyle = prefersReducedMotion
    ? undefined
    : {
        '--mx': `${tilt.mx}%`,
        '--my': `${tilt.my}%`,
        transform: `perspective(1050px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg) translate3d(0, ${
          tilt.active ? '-4px' : '0px'
        }, 0)`,
      };

  return (
    <motion.article
      ref={cardRef}
      variants={cardRevealVariants}
      className={`industry-card ${tilt.active ? 'industry-card--active' : ''}`}
      style={interactiveStyle}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      <Link to={`/industries#${industry.id}`} className="industry-card__link">
        <div className="industry-card__media">
          <SafeImage
            src={industry.image}
            alt={copy.name}
            label={copy.name}
            className="industry-card__img"
            loading="lazy"
          />
          <div className="industry-card__overlay" aria-hidden="true" />
          <div className="industry-card__sheen" aria-hidden="true" />
        </div>

        <div className="industry-card__content">
          <div className="industry-card__top">
            <span className="tech-label industry-card__code">{industry.code}</span>
            <span className="industry-card__arrow" aria-hidden="true">
              <ArrowUpRight size={17} className="rtl-flip" />
            </span>
          </div>
          <div className="industry-card__bottom">
            <h3 className="industry-card__title">{copy.name}</h3>
            <p className="industry-card__tagline">{copy.tagline}</p>
          </div>
        </div>
      </Link>
    </motion.article>
  );
}
