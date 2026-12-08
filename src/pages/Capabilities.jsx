import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowUpRight, CheckCircle2, Cpu, FileCheck2, Info, Layers, Scissors } from 'lucide-react';
import PageTransition from '../components/PageTransition';
import PageBackdrop from '../components/PageBackdrop';
import InteractiveImage from '../components/InteractiveImage';
import AnimatedCounter from '../components/AnimatedCounter';
import QuoteCTA from '../components/QuoteCTA';
import { FACILITY_IMAGES } from '../data/imageRegistry';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { useUI } from '../context/UIContext';
import { useLanguage } from '../i18n/LanguageContext';
import { fadeUpVariants, staggerContainerVariants } from '../animations/motionVariants';
import './Capabilities.css';

const CAP_ICONS = [Layers, Scissors, Scissors, Cpu, CheckCircle2, FileCheck2, Layers];

export default function Capabilities() {
  const { t } = useLanguage();
  const c = t.capabilitiesPage;

  useDocumentTitle(c.pageTitle, c.lead);

  const { prefersReducedMotion } = useUI();

  return (
    <PageTransition>
      <section className="page-hero">
        <PageBackdrop variant="capabilities" />
        <div className="page-hero__grid" aria-hidden="true" />
        <div className="container" style={{ position: 'relative', zIndex: 2 }}>
          <motion.div
            initial={prefersReducedMotion ? false : 'hidden'}
            animate="visible"
            variants={fadeUpVariants}
          >
            <span className="eyebrow">{c.eyebrow}</span>
            <h1 className="heading-xl cap-hero__title">{c.heading}</h1>
            <p className="lead cap-hero__lead">{c.lead}</p>
          </motion.div>
        </div>
      </section>

      {/* Specialization & Machinery Split (Light Silver-White Surface) */}
      <section className="section surface-light cap-machinery">
        <div className="container cap-machinery__grid">
          <motion.div
            className="cap-machinery__visual"
            initial={prefersReducedMotion ? false : 'hidden'}
            whileInView="visible"
            viewport={{ once: true, amount: 0.05 }}
            variants={fadeUpVariants}
          >
            <InteractiveImage
              src={FACILITY_IMAGES.bandsaw}
              alt={c.bandsawAlt}
              badge={c.bandsawBadge}
              aspectRatio="16 / 10"
              loading="lazy"
            />
            <p className="cap-machinery__caption tech-label">{c.bandsawCaption}</p>
          </motion.div>

          <motion.div
            className="cap-machinery__copy"
            initial={prefersReducedMotion ? false : 'hidden'}
            whileInView="visible"
            viewport={{ once: true, amount: 0.05 }}
            variants={fadeUpVariants}
            custom={0.1}
          >
            <span className="eyebrow eyebrow--warm">{c.specEyebrow}</span>
            <h2 className="heading-lg cap-machinery__heading">{c.specHeading}</h2>

            <div className="cap-machinery__paragraphs">
              <p className="lead">{c.specPara}</p>
              <p className="lead">{c.machineryPara1}</p>
              <p className="lead">{c.machineryPara2}</p>
            </div>

            <div className="cap-specs">
              <div className="cap-specs__head">
                <span className="tech-label">{c.capBoxLabel}</span>
              </div>
              <div className="cap-specs__grid">
                <div className="cap-specs__cell">
                  <div className="cap-specs__val" dir="ltr">
                    <AnimatedCounter value={600} suffix=" mm" />
                  </div>
                  <span className="cap-specs__label">{c.height}</span>
                  <motion.span
                    className="cap-specs__bar"
                    initial={prefersReducedMotion ? false : { scaleX: 0 }}
                    whileInView={{ scaleX: 0.35 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
                  />
                </div>
                <div className="cap-specs__cell">
                  <div className="cap-specs__val" dir="ltr">
                    <AnimatedCounter value={1600} suffix=" mm" />
                  </div>
                  <span className="cap-specs__label">{c.width}</span>
                  <motion.span
                    className="cap-specs__bar"
                    initial={prefersReducedMotion ? false : { scaleX: 0 }}
                    whileInView={{ scaleX: 0.65 }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.0, ease: [0.16, 1, 0.3, 1] }}
                  />
                </div>
                <div className="cap-specs__cell">
                  <div className="cap-specs__val" dir="ltr">
                    <AnimatedCounter value={4000} suffix=" mm" />
                  </div>
                  <span className="cap-specs__label">{c.length}</span>
                  <motion.span
                    className="cap-specs__bar"
                    initial={prefersReducedMotion ? false : { scaleX: 0 }}
                    whileInView={{ scaleX: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.15, ease: [0.16, 1, 0.3, 1] }}
                  />
                </div>
              </div>
              <div className="cap-specs__note" role="note">
                <Info size={15} />
                <span>{c.capDisclaimer}</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Core Capabilities (Metallic Grey Surface) */}
      <section className="section surface-metallic">
        <div className="container">
          <div className="home-section-head">
            <div>
              <span className="eyebrow">{c.opsEyebrow}</span>
              <h2 className="heading-lg">{c.opsHeading}</h2>
            </div>
            <Link to="/contact" className="btn btn--primary btn--sm">
              <span>{c.opsCta}</span>
              <ArrowUpRight size={15} className="rtl-flip" />
            </Link>
          </div>

          <motion.div
            className="cap-list__grid"
            variants={staggerContainerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.05 }}
          >
            {c.items.map((item, idx) => {
              const Icon = CAP_ICONS[idx % CAP_ICONS.length];
              const isWide = idx === c.items.length - 1;
              return (
                <motion.article
                  key={idx}
                  variants={fadeUpVariants}
                  className={`cap-card ${isWide ? 'cap-card--wide' : ''}`}
                >
                  <div className="cap-card__head">
                    <span className="cap-card__icon">
                      <Icon size={19} />
                    </span>
                    <span className="tech-label">0{idx + 1}</span>
                  </div>
                  <div className="cap-card__body">
                    <h3 className="cap-card__title">{item.title}</h3>
                    <p className="cap-card__desc">{item.description}</p>
                  </div>
                  {isWide && (
                    <div className="cap-card__hubs">
                      {t.common.hubs.map((hub) => (
                        <span key={hub} className="grade-chip">
                          {hub}
                        </span>
                      ))}
                    </div>
                  )}
                </motion.article>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* Global Mill Alliances (Dark Navy Surface) */}
      <section className="section surface-navy cap-alliance" style={{ position: 'relative', overflow: 'hidden' }}>
        <PageBackdrop variant="capabilities" />
        <div className="container cap-alliance__grid" style={{ position: 'relative', zIndex: 2 }}>
          <div>
            <span className="eyebrow">{c.allianceEyebrow}</span>
            <h2 className="heading-lg" style={{ marginBottom: '1rem' }}>
              {c.allianceHeading}
            </h2>
            <p className="lead" style={{ marginBottom: '1.75rem' }}>
              {c.allianceText}
            </p>
            <Link to="/products" className="btn btn--ghost">
              <span>{t.common.browseProducts}</span>
              <ArrowUpRight size={16} className="rtl-flip" />
            </Link>
          </div>

          <InteractiveImage
            src={FACILITY_IMAGES.warehouse}
            alt={c.warehouseAlt}
            badge={c.warehouseBadge}
            aspectRatio="16 / 10"
            loading="lazy"
          />
        </div>
      </section>

      <QuoteCTA />
    </PageTransition>
  );
}
