import { useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Mail, MapPin, Phone } from 'lucide-react';
import PageTransition from '../components/PageTransition';
import PageBackdrop from '../components/PageBackdrop';
import ContactForm from '../components/ContactForm';
import IndiaLocationMap from '../components/IndiaLocationMap';
import { COMPANY } from '../data/company';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { useUI } from '../context/UIContext';
import { useLanguage } from '../i18n/LanguageContext';
import { fadeUpVariants, staggerContainerVariants } from '../animations/motionVariants';
import './Contact.css';

export default function Contact() {
  const { t } = useLanguage();
  const c = t.contactPage;

  useDocumentTitle(c.pageTitle, c.lead);

  const [searchParams] = useSearchParams();
  const defaultProduct = searchParams.get('product') || '';
  const { prefersReducedMotion } = useUI();

  return (
    <PageTransition>
      <section className="page-hero">
        <PageBackdrop variant="contact" />
        <div className="page-hero__grid" aria-hidden="true" />
        <div className="container" style={{ position: 'relative', zIndex: 2 }}>
          <motion.div
            initial={prefersReducedMotion ? false : 'hidden'}
            animate="visible"
            variants={fadeUpVariants}
          >
            <span className="eyebrow eyebrow--warm">{c.eyebrow}</span>
            <h1 className="heading-xl contact-hero__title">{c.heading}</h1>
            <p className="lead contact-hero__lead">{c.lead}</p>
          </motion.div>
        </div>
      </section>

      <section className="section surface-light contact-main">
        <div className="container">
          <div className="contact-grid">
            <motion.div
              className="contact-map-col"
              initial={prefersReducedMotion ? false : 'hidden'}
              whileInView="visible"
              viewport={{ once: true, amount: 0.05 }}
              variants={fadeUpVariants}
            >
              <IndiaLocationMap />
            </motion.div>

            <motion.div
              className="contact-form-panel"
              initial={prefersReducedMotion ? false : 'hidden'}
              whileInView="visible"
              viewport={{ once: true, amount: 0.05 }}
              variants={fadeUpVariants}
              custom={0.1}
            >
              <span className="eyebrow">{c.formEyebrow}</span>
              <h2 className="heading-md" style={{ marginBottom: '0.5rem' }}>
                {c.formHeading}
              </h2>
              <p className="lead" style={{ fontSize: '0.96rem', marginBottom: '1.75rem' }}>
                {c.formSub}
              </p>
              <ContactForm defaultProduct={defaultProduct} />
            </motion.div>
          </div>

          {/* Three compact horizontal contact cards below both columns */}
          <motion.div
            className="contact-cards-row"
            variants={staggerContainerVariants}
            initial={prefersReducedMotion ? false : 'hidden'}
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
          >
            <motion.article variants={fadeUpVariants} className="contact-strip-card">
              <div className="contact-strip-card__icon" aria-hidden="true">
                <Phone size={18} />
              </div>
              <div className="contact-strip-card__body">
                <h2 className="contact-strip-card__title">{c.callUsLabel}</h2>
                <a href={COMPANY.contact.phoneHref} className="contact-strip-card__val" dir="ltr">
                  {COMPANY.contact.phone}
                </a>
              </div>
            </motion.article>

            <motion.article variants={fadeUpVariants} className="contact-strip-card">
              <div className="contact-strip-card__icon" aria-hidden="true">
                <Mail size={18} />
              </div>
              <div className="contact-strip-card__body">
                <h2 className="contact-strip-card__title">{c.emailUsLabel}</h2>
                <a href={COMPANY.contact.emailHref} className="contact-strip-card__val" dir="ltr">
                  {COMPANY.contact.email}
                </a>
              </div>
            </motion.article>

            <motion.article
              variants={fadeUpVariants}
              className="contact-strip-card contact-strip-card--address"
            >
              <div className="contact-strip-card__icon" aria-hidden="true">
                <MapPin size={18} />
              </div>
              <div className="contact-strip-card__body">
                <h2 className="contact-strip-card__title">{c.headOfficeLabel}</h2>
                <address className="contact-strip-card__address">
                  {t.common.addressLines.join(' ')}
                </address>
              </div>
            </motion.article>
          </motion.div>
        </div>
      </section>
    </PageTransition>
  );
}
