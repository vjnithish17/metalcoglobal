import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowUpRight, Phone } from 'lucide-react';
import { COMPANY } from '../data/company';
import { fadeUpVariants } from '../animations/motionVariants';
import { useLanguage } from '../i18n/LanguageContext';
import './QuoteCTA.css';

export default function QuoteCTA({
  heading,
  supportingText,
  eyebrow,
}) {
  const { t } = useLanguage();

  return (
    <section className="quote-cta section">
      <div className="container">
        <motion.div
          className="quote-cta__panel"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.25 }}
          variants={fadeUpVariants}
        >
          <div className="quote-cta__glow" aria-hidden="true" />
          <div className="quote-cta__content">
            <span className="eyebrow eyebrow--warm">{eyebrow || t.quoteCta.eyebrow}</span>
            <h2 className="heading-lg quote-cta__heading">{heading || t.quoteCta.heading}</h2>
            <p className="lead quote-cta__text">{supportingText || t.quoteCta.text}</p>
          </div>
          <div className="quote-cta__actions">
            <Link to="/contact" className="btn btn--primary">
              <span>{t.common.requestQuote}</span>
              <ArrowUpRight size={17} className="rtl-flip" />
            </Link>
            <a href={COMPANY.contact.phoneHref} className="btn btn--ghost">
              <Phone size={15} />
              <span dir="ltr">{COMPANY.contact.phone}</span>
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
