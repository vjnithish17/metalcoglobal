import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  Award,
  CheckCircle2,
  Compass,
  Globe2,
  Layers,
  MapPin,
  ShieldCheck,
} from 'lucide-react';
import PageTransition from '../components/PageTransition';
import PageBackdrop from '../components/PageBackdrop';
import AnimatedCounter from '../components/AnimatedCounter';
import InteractiveImage from '../components/InteractiveImage';
import QuoteCTA from '../components/QuoteCTA';
import { COMPANY } from '../data/company';
import { FACILITY_IMAGES, PRODUCT_IMAGES } from '../data/imageRegistry';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { useUI } from '../context/UIContext';
import { useLanguage } from '../i18n/LanguageContext';
import { fadeUpVariants, staggerContainerVariants } from '../animations/motionVariants';
import './About.css';

const GALLERY_SOURCES = [
  FACILITY_IMAGES.warehouse,
  FACILITY_IMAGES.bandsaw,
  FACILITY_IMAGES.millSheets,
  PRODUCT_IMAGES['aluminium-alloy-extrusions'],
];

export default function About() {
  const { t } = useLanguage();
  const a = t.about;

  useDocumentTitle(a.pageTitle, a.heroContent);

  const { prefersReducedMotion } = useUI();

  const strengthsData = [
    {
      id: 'experience',
      Icon: ShieldCheck,
      statValue: 30,
      statSuffix: '+',
      title: t.strengths.experienceTitle,
      description: t.strengths.experienceDesc,
    },
    {
      id: 'range',
      Icon: Layers,
      statValue: null,
      statText: t.strengths.rangeShort,
      title: t.strengths.rangeTitle,
      description: t.strengths.rangeDesc,
    },
    {
      id: 'network',
      Icon: Globe2,
      statValue: 4,
      statSuffix: t.strengths.networkSuffix,
      title: t.strengths.networkTitle,
      description: t.strengths.networkDesc,
    },
    {
      id: 'customer',
      Icon: CheckCircle2,
      statValue: null,
      statText: t.strengths.customerShort,
      title: t.strengths.customerTitle,
      description: t.strengths.customerDesc,
    },
  ];

  const storyParagraphs = [a.storyPara1, a.storyPara2, a.storyPara3, a.storyPara4];

  return (
    <PageTransition>
      {/* 1. Cinematic Company Introduction (Dark) */}
      <section className="page-hero about-hero">
        <PageBackdrop variant="about" />
        <div className="page-hero__grid" aria-hidden="true" />
        <div className="container about-hero__grid" style={{ position: 'relative', zIndex: 2 }}>
          <motion.div
            initial={prefersReducedMotion ? false : 'hidden'}
            animate="visible"
            variants={fadeUpVariants}
          >
            <span className="eyebrow">{a.heroEyebrow}</span>
            <h1 className="heading-xl about-hero__title">{a.heroHeading}</h1>
            <p className="lead about-hero__lead">{a.heroContent}</p>
          </motion.div>

          <motion.div
            className="about-hero__visual"
            initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
          >
            <InteractiveImage
              src={FACILITY_IMAGES.heroFallback}
              alt={a.heroImgCaptionTitle}
              badge={a.heroBadge}
              captionTitle={a.heroImgCaptionTitle}
              captionText={a.heroImgCaptionText}
              aspectRatio="4 / 3"
              loading="eager"
              className="about-hero__interactive"
            />
          </motion.div>
        </div>
      </section>

      {/* 2. Company Story & Certification (Light Silver-White Surface) */}
      <section className="section surface-light about-story">
        <div className="container about-story__grid">
          <motion.div
            className="about-story__copy"
            initial={prefersReducedMotion ? false : 'hidden'}
            whileInView="visible"
            viewport={{ once: true, amount: 0.05 }}
            variants={fadeUpVariants}
          >
            <span className="eyebrow">{a.storyEyebrow}</span>
            <h2 className="heading-lg about-story__heading">{a.storyHeading}</h2>
            <div className="about-story__paragraphs">
              {storyParagraphs.map((paragraph, idx) => (
                <p key={idx} className="lead">
                  {paragraph}
                </p>
              ))}
            </div>

            <div className="about-story__certification" role="note" aria-label={a.certTitle}>
              <div className="about-story__cert-head">
                <Award size={18} className="about-story__cert-icon" />
                <strong>{a.certTitle}</strong>
              </div>
              <p>{a.certNote}</p>
            </div>
          </motion.div>

          <motion.div
            className="about-story__visuals"
            initial={prefersReducedMotion ? false : 'hidden'}
            whileInView="visible"
            viewport={{ once: true, amount: 0.05 }}
            variants={fadeUpVariants}
            custom={0.12}
          >
            <InteractiveImage
              src={FACILITY_IMAGES.warehouse}
              alt={a.warehouseAlt}
              badge={a.warehouseBadge}
              aspectRatio="16 / 10"
              loading="lazy"
            />
            <div className="about-story__hubs-card">
              <div className="about-story__hubs-head">
                <MapPin size={17} />
                <span className="tech-label">{a.footprintLabel}</span>
              </div>
              <div className="about-story__hubs-grid">
                {t.common.hubs.map((city, i) => (
                  <div key={city} className="about-story__hub">
                    <span className="tech-label">0{i + 1}</span>
                    <strong>{city}</strong>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 3. Industry Experience & Strengths (Metallic Grey Surface) */}
      <section className="section surface-metallic about-strengths">
        <div className="container">
          <div className="about-section-head">
            <span className="eyebrow">{a.strengthsEyebrow}</span>
            <h2 className="heading-lg">{a.strengthsHeading}</h2>
          </div>

          <motion.div
            className="about-strengths__grid"
            variants={staggerContainerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.05 }}
          >
            {strengthsData.map((item) => {
              const Icon = item.Icon;
              return (
                <motion.div key={item.id} variants={fadeUpVariants} className="about-strengths__card">
                  <Icon size={22} className="about-strengths__icon" />
                  <div className="about-strengths__metric">
                    {item.statValue !== null ? (
                      <AnimatedCounter value={item.statValue} suffix={item.statSuffix} />
                    ) : (
                      <span>{item.statText}</span>
                    )}
                  </div>
                  <h3 className="about-strengths__title">{item.title}</h3>
                  <p className="about-strengths__desc">{item.description}</p>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* 4. Vision & Values (Light Silver-White Surface) */}
      <section className="section surface-light about-vision">
        <div className="container about-vision__grid">
          <motion.div
            className="about-vision__panel"
            initial={prefersReducedMotion ? false : 'hidden'}
            whileInView="visible"
            viewport={{ once: true, amount: 0.05 }}
            variants={fadeUpVariants}
          >
            <InteractiveImage
              src={FACILITY_IMAGES.aboutShowcase}
              alt={t.home.aboutImgAlt}
              badge={t.home.indianOps}
              aspectRatio="16 / 9"
              loading="lazy"
            />
            <div className="about-vision__copy">
              <span className="eyebrow eyebrow--warm">
                <Compass size={13} style={{ display: 'inline', marginInlineEnd: 6 }} />
                {a.visionLabel}
              </span>
              <blockquote className="about-vision__quote">&ldquo;{a.visionQuote}&rdquo;</blockquote>
            </div>
          </motion.div>

          <motion.div
            className="about-values"
            variants={staggerContainerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.05 }}
          >
            <span className="eyebrow">{a.valuesEyebrow}</span>
            <h2 className="heading-md" style={{ marginBottom: '1.5rem' }}>
              {a.valuesHeading}
            </h2>

            <div className="about-values__list">
              {a.values.map((val, idx) => (
                <motion.div key={idx} variants={fadeUpVariants} className="about-values__item">
                  <span className="tech-label about-values__num">0{idx + 1}</span>
                  <div>
                    <h3>{val.title}</h3>
                    <p>{val.detail}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* 5. Operational Timeline (Dark Navy Surface) */}
      <section className="section surface-navy about-timeline">
        <div className="container">
          <div className="about-section-head">
            <span className="eyebrow eyebrow--warm">{a.timelineEyebrow}</span>
            <h2 className="heading-lg">{a.timelineHeading}</h2>
          </div>

          <motion.div
            className="about-timeline__grid"
            variants={staggerContainerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.05 }}
          >
            {a.milestones.map((item) => (
              <motion.article key={item.code} variants={fadeUpVariants} className="about-timeline__step">
                <div className="about-timeline__step-head">
                  <span className="about-timeline__dot" aria-hidden="true" />
                  <span className="tech-label">{item.code}</span>
                </div>
                <h3>{item.title}</h3>
                <p>{item.detail}</p>
              </motion.article>
            ))}
          </motion.div>
        </div>
      </section>

      {/* 6. Industrial Photography Gallery (Dark Charcoal with Animated Backdrop) */}
      <section className="section surface-dark about-gallery" style={{ position: 'relative', overflow: 'hidden' }}>
        <PageBackdrop variant="about" />
        <div className="container" style={{ position: 'relative', zIndex: 2 }}>
          <div className="home-section-head">
            <div>
              <span className="eyebrow">{a.galleryEyebrow}</span>
              <h2 className="heading-lg">{a.galleryHeading}</h2>
              <p className="lead" style={{ marginTop: '0.65rem', maxWidth: '62ch', fontSize: '0.96rem' }}>
                {a.galleryDisclaimer}
              </p>
            </div>
            <Link to="/capabilities" className="btn btn--ghost btn--sm">
              <span>{a.exploreCapabilitiesBtn}</span>
              <ArrowUpRight size={15} className="rtl-flip" />
            </Link>
          </div>

          <div className="about-gallery__grid">
            {a.gallery.map((item, idx) => (
              <figure key={idx} className="about-gallery__card">
                <InteractiveImage
                  src={GALLERY_SOURCES[idx] || FACILITY_IMAGES.aboutShowcase}
                  alt={item.title}
                  badge={item.badge}
                  aspectRatio="4 / 3"
                  loading="lazy"
                  className="about-gallery__interactive"
                />
                <figcaption className="about-gallery__cap">
                  <h3>{item.title}</h3>
                  <p>{item.caption}</p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Global Supply & Sourcing (Metallic Grey Surface) */}
      <section className="section surface-metallic about-sourcing">
        <div className="container about-sourcing__grid">
          <div>
            <span className="eyebrow">{a.sourcingEyebrow}</span>
            <h2 className="heading-lg" style={{ marginBottom: '1rem' }}>
              {a.sourcingHeading}
            </h2>
            <p className="lead" style={{ marginBottom: '1.75rem' }}>
              {a.sourcingText}
            </p>
            <div className="about-sourcing__actions">
              <Link to="/products" className="btn btn--primary">
                <span>{t.common.browseProducts}</span>
                <ArrowUpRight size={16} className="rtl-flip" />
              </Link>
              <Link to="/contact" className="btn btn--ghost">
                <span>{t.common.contactSales}</span>
              </Link>
            </div>
          </div>

          <div className="about-sourcing__visual">
            <InteractiveImage
              src={FACILITY_IMAGES.extrusionPress}
              alt={a.sourcingImgAlt}
              badge={a.sourcingBadge}
              aspectRatio="16 / 10"
              loading="lazy"
            />
          </div>
        </div>
      </section>

      {/* 8. Enquiry CTA */}
      <QuoteCTA
        eyebrow={t.common.partnerWithUs}
        heading={a.partnerHeading}
        supportingText={a.partnerText}
      />
    </PageTransition>
  );
}
