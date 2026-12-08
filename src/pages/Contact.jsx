import { useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Clock, Mail, MapPin, Phone } from 'lucide-react';
import PageTransition from '../components/PageTransition';
import PageBackdrop from '../components/PageBackdrop';
import ContactForm from '../components/ContactForm';
import IndiaLocationMap from '../components/IndiaLocationMap';
import { COMPANY } from '../data/company';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { useUI } from '../context/UIContext';
import { useLanguage } from '../i18n/LanguageContext';
import { fadeUpVariants } from '../animations/motionVariants';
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

      <section className="section surface-light">
        <div className="container contact-grid">
          <motion.div
            className="contact-info"
            initial={prefersReducedMotion ? false : 'hidden'}
            whileInView="visible"
            viewport={{ once: true, amount: 0.05 }}
            variants={fadeUpVariants}
          >
            <IndiaLocationMap />

            <div className="contact-info__card">
              <span className="eyebrow">{c.directEyebrow}</span>
              <h2 className="heading-md" style={{ marginBottom: '1.5rem' }}>
                Metalco Extrusions Global LLP
              </h2>

              <ul className="contact-info__list">
                <li>
                  <div className="contact-info__icon">
                    <Phone size={18} />
                  </div>
                  <div>
                    <span className="tech-label">{c.phoneLabel}</span>
                    <a href={COMPANY.contact.phoneHref} className="contact-info__val" dir="ltr">
                      {COMPANY.contact.phone}
                    </a>
                  </div>
                </li>

                <li>
                  <div className="contact-info__icon">
                    <Mail size={18} />
                  </div>
                  <div>
                    <span className="tech-label">{c.emailLabel}</span>
                    <a href={COMPANY.contact.emailHref} className="contact-info__val" dir="ltr">
                      {COMPANY.contact.email}
                    </a>
                  </div>
                </li>

                <li>
                  <div className="contact-info__icon">
                    <MapPin size={18} />
                  </div>
                  <div>
                    <span className="tech-label">{c.headOfficeLabel}</span>
                    <address className="contact-info__address">
                      {t.common.addressLines.map((line) => (
                        <span key={line}>
                          {line}
                          <br />
                        </span>
                      ))}
                    </address>
                  </div>
                </li>

                <li>
                  <div className="contact-info__icon">
                    <Clock size={18} />
                  </div>
                  <div>
                    <span className="tech-label">{c.regionsLabel}</span>
                    <p className="contact-info__val">{t.common.hubs.join(' · ')}</p>
                  </div>
                </li>
              </ul>
            </div>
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
      </section>
    </PageTransition>
  );
}
