import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import SafeImage from './SafeImage';
import { useUI } from '../context/UIContext';
import { useLanguage } from '../i18n/LanguageContext';
import { cardRevealVariants } from '../animations/motionVariants';
import './ProductCard.css';

export default function ProductCard({ product, index = 0 }) {
  const { prefersReducedMotion } = useUI();
  const { t, getProductCopy } = useLanguage();
  const copy = getProductCopy(product);
  const cardRef = useRef(null);
  const rafRef = useRef(0);

  useEffect(() => {
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  const handleMouseMove = (e) => {
    if (prefersReducedMotion || !cardRef.current) return;
    const clientX = e.clientX;
    const clientY = e.clientY;

    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    rafRef.current = requestAnimationFrame(() => {
      const node = cardRef.current;
      if (!node) return;
      const rect = node.getBoundingClientRect();
      const x = Math.max(0, Math.min(1, (clientX - rect.left) / rect.width));
      const y = Math.max(0, Math.min(1, (clientY - rect.top) / rect.height));
      const rx = ((0.5 - y) * 7.5).toFixed(2);
      const ry = ((x - 0.5) * 9.5).toFixed(2);

      node.style.setProperty('--rx', `${rx}deg`);
      node.style.setProperty('--ry', `${ry}deg`);
      node.style.setProperty('--glow-x', `${(x * 100).toFixed(1)}%`);
      node.style.setProperty('--glow-y', `${(y * 100).toFixed(1)}%`);
    });
  };

  const handleMouseLeave = () => {
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    const node = cardRef.current;
    if (!node) return;
    node.style.setProperty('--rx', '0deg');
    node.style.setProperty('--ry', '0deg');
    node.style.setProperty('--glow-x', '50%');
    node.style.setProperty('--glow-y', '50%');
  };

  return (
    <motion.article
      variants={cardRevealVariants}
      className="product-card-wrap"
      style={{ perspective: 1100 }}
    >
      <Link
        ref={cardRef}
        to={`/products/${product.slug}`}
        className="product-card"
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
      >
        <div className="product-card__sheen" aria-hidden="true" />
        <div className="product-card__rim" aria-hidden="true" />
        <div className="product-card__media">
            <SafeImage
            src={product.image}
            alt={`${copy.title} — ${copy.form}`}
            className="product-card__img"
            loading="lazy"
          />
          <div className="product-card__media-overlay" aria-hidden="true" />
          <span className="product-card__index tech-label">
            {String(index + 1).padStart(2, '0')}
          </span>
        </div>

        <div className="product-card__body">
          <div className="product-card__meta">
            <span className="tech-label">{copy.form}</span>
            {product.sourceTag && (
              <span
                className={`product-card__source ${
                  product.category === 'catalogue-forms' ? 'product-card__source--catalogue' : ''
                }`}
              >
                {product.category === 'catalogue-forms'
                  ? t.productsPage.sourceCatalogue
                  : t.productsPage.sourceCore}
              </span>
            )}
          </div>

          <h3 className="product-card__title">{copy.title}</h3>
          <p className="product-card__desc">{copy.shortDescription}</p>

          <div className="product-card__footer">
            <span className="tech-label">
              {product.grades?.length
                ? `${product.grades.length} ${t.productsPage.gradesListedSuffix}`
                : t.productsPage.customSupply}
            </span>
            <span className="product-card__action">
              <span>{t.productsPage.viewProduct}</span>
              <ArrowUpRight size={15} className="rtl-flip" />
            </span>
          </div>
        </div>
      </Link>
    </motion.article>
  );
}
