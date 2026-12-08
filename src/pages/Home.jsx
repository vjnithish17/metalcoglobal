import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowUpRight, CheckCircle2, Globe2, Layers, ShieldCheck } from 'lucide-react';
import Hero from '../components/Hero';
import ProductCard from '../components/ProductCard';
import IndustryCard from '../components/IndustryCard';
import AnimatedCounter from '../components/AnimatedCounter';
import QuoteCTA from '../components/QuoteCTA';
import InteractiveImage from '../components/InteractiveImage';
import PageTransition from '../components/PageTransition';
import { COMPANY } from '../data/company';
import { CORE_OFFERINGS } from '../data/products';
import { INDUSTRIES } from '../data/industries';
import { FACILITY_IMAGES } from '../data/imageRegistry';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { useUI } from '../context/UIContext';
import { useLanguage } from '../i18n/LanguageContext';
import { fadeUpVariants, staggerContainerVariants } from '../animations/motionVariants';
import { gsap } from '../animations/gsapConfig';
import './Home.css';

const STRENGTH_ICONS = {
  experience: ShieldCheck,
  range: Layers,
  network: Globe2,
  customer: CheckCircle2,
};

export default function Home() {
  const { prefersReducedMotion } = useUI();
  const { t } = useLanguage();
  useDocumentTitle(t.home.pageTitle, t.hero.supporting);
  const supplySectionRef = useRef(null);
  const supplyImgRef = useRef(null);

  useEffect(() => {
    if (prefersReducedMotion || !supplySectionRef.current || !supplyImgRef.current) {
      return undefined;
    }

    const ctx = gsap.context(() => {
      gsap.fromTo(
        supplyImgRef.current,
        { yPercent: -8, scale: 1.08 },
        {
          yPercent: 8,
          scale: 1.02,
          ease: 'none',
          scrollTrigger: {
            trigger: supplySectionRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        }
      );
    }, supplySectionRef);

    return () => ctx.revert();
  }, [prefersReducedMotion]);

  return (
    <PageTransition>
      {/* Section 1-2: Dark Cinematic 3D Hero */}
      <Hero />

      {/* Section 3: Our Core Offerings (Light Silver-White Surface) */}
      <section id="core-offerings" className="section surface-light home-offerings">
        <div className="container">
          <div className="home-section-head">
            <div>
              <span className="eyebrow">{t.home.offeringsEyebrow}</span>
              <h2 className="heading-lg">{t.home.offeringsTitle}</h2>
            </div>
            <Link to="/products" className="btn btn--ghost btn--sm">
              <span>{t.common.exploreCatalogue}</span>
              <ArrowUpRight size={15} className="rtl-flip" />
            </Link>
          </div>

          <motion.div
            className="home-offerings__grid"
            variants={staggerContainerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.05 }}
          >
            {CORE_OFFERINGS.map((product, index) => (
              <ProductCard key={product.id} product={product} index={index} />
            ))}
          </motion.div>
        </div>
      </section>

      {/* Section 4: About Metalco Preview (Dark Navy Storytelling) */}
      <section className="section surface-navy home-about">
        <div className="container home-about__grid">
          <motion.div
            className="home-about__media"
            initial={prefersReducedMotion ? false : 'hidden'}
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
            variants={fadeUpVariants}
          >
            <InteractiveImage
              src={FACILITY_IMAGES.aboutShowcase}
              alt={t.home.aboutImgAlt}
              badge={t.home.indianOps}
              captionText={t.common.hubs.join(' · ')}
              aspectRatio="4 / 3"
              loading="lazy"
            />
          </motion.div>

          <motion.div
            className="home-about__copy"
            initial={prefersReducedMotion ? false : 'hidden'}
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
            variants={fadeUpVariants}
            custom={0.1}
          >
            <span className="eyebrow">{t.home.aboutEyebrow}</span>
            <h2 className="heading-lg home-about__heading">{t.home.aboutHeading}</h2>
            <div className="home-about__paragraphs">
              <p className="lead">{t.home.aboutPara1}</p>
              <p className="lead">{t.home.aboutPara2}</p>
            </div>
            <div className="home-about__actions">
              <Link to="/about" className="btn btn--primary">
                <span>{t.common.ourStory}</span>
                <ArrowUpRight size={16} className="rtl-flip" />
              </Link>
              <Link to="/capabilities" className="btn btn--ghost">
                <span>{t.nav.capabilities}</span>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Section 5: Industries We Serve (Light Silver-White Surface) */}
      <section className="section surface-light home-industries">
        <div className="container">
          <div className="home-section-head">
            <div>
              <span className="eyebrow">{t.home.industriesEyebrow}</span>
              <h2 className="heading-lg">{t.home.industriesTitle}</h2>
            </div>
            <Link to="/industries" className="btn btn--ghost btn--sm">
              <span>{t.common.viewAllSectors}</span>
              <ArrowUpRight size={15} className="rtl-flip" />
            </Link>
          </div>

          <motion.div
            className="home-industries__grid"
            variants={staggerContainerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.05 }}
          >
            {INDUSTRIES.map((industry) => (
              <IndustryCard key={industry.id} industry={industry} />
            ))}
          </motion.div>
        </div>
      </section>

      {/* Section 6: Global Material Supply (Dark Cinematic Parallax) */}
      <section ref={supplySectionRef} className="surface-dark home-supply">
        <div className="home-supply__media" aria-hidden="true">
          <img
            ref={supplyImgRef}
            src={FACILITY_IMAGES.warehouse}
            alt=""
            className="home-supply__img"
            loading="lazy"
          />
          <div className="home-supply__overlay" />
        </div>

        <div className="container home-supply__inner">
          <motion.div
            className="home-supply__card"
            initial={prefersReducedMotion ? false : 'hidden'}
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={fadeUpVariants}
          >
            <span className="eyebrow eyebrow--warm">{t.home.supplyEyebrow}</span>
            <h2 className="heading-lg home-supply__heading">{t.home.supplyHeading}</h2>
            <p className="lead home-supply__desc">{t.home.supplyDesc}</p>
            <div className="home-supply__actions">
              <Link to="/contact" className="btn btn--primary">
                <span>{t.common.partnerWithUs}</span>
                <ArrowUpRight size={16} className="rtl-flip" />
              </Link>
              <Link to="/capabilities" className="btn btn--ghost">
                <span>{t.home.cutToSizeCta}</span>
              </Link>
            </div>
          </motion.div>

          <motion.div
            className="home-supply__preview-stage"
            initial={prefersReducedMotion ? false : 'hidden'}
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={fadeUpVariants}
            custom={0.14}
          >
            <InteractiveImage
              src={FACILITY_IMAGES.bandsaw}
              alt={t.home.bandsawAlt}
              badge={t.home.machineCapLabel}
              captionText={t.home.machineCapSummary}
              aspectRatio="16 / 10"
              loading="lazy"
            />
          </motion.div>
        </div>
      </section>

      {/* Section 7: Why Metalco (Metallic Grey Specification Strip) */}
      <section className="section surface-metallic home-why">
        <div className="container">
          <div className="home-section-head">
            <div>
              <span className="eyebrow">{t.home.whyEyebrow}</span>
              <h2 className="heading-lg">{t.home.whyHeading}</h2>
            </div>
          </div>

          <motion.div
            className="home-why__strip"
            variants={staggerContainerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.05 }}
          >
            {COMPANY.whyMetalco.strengths.map((item, idx) => {
              const Icon = STRENGTH_ICONS[item.id] || ShieldCheck;
              const strengthMap = {
                experience: {
                  title: t.strengths.experienceTitle,
                  desc: t.strengths.experienceDesc,
                  suffix: item.statSuffix,
                },
                range: {
                  title: t.strengths.rangeTitle,
                  desc: t.strengths.rangeDesc,
                  statText: t.strengths.rangeBadge,
                },
                network: {
                  title: t.strengths.networkTitle,
                  desc: t.strengths.networkDesc,
                  suffix: t.strengths.networkSuffix,
                },
                customer: {
                  title: t.strengths.customerTitle,
                  desc: t.strengths.customerDesc,
                  statText: t.strengths.customerBadge,
                },
              }[item.id];

              return (
                <motion.div
                  key={item.id}
                  variants={fadeUpVariants}
                  className="home-why__cell"
                >
                  <div className="home-why__cell-top">
                    <span className="tech-label">0{idx + 1}</span>
                    <Icon size={18} className="home-why__icon" />
                  </div>
                  <div className="home-why__metric">
                    {item.statValue !== null ? (
                      <AnimatedCounter
                        value={item.statValue}
                        suffix={strengthMap?.suffix || item.statSuffix}
                      />
                    ) : (
                      <span>{strengthMap?.statText || item.statText}</span>
                    )}
                  </div>
                  <h3 className="home-why__title">{strengthMap?.title || item.title}</h3>
                  <p className="home-why__desc">{strengthMap?.desc || item.description}</p>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* Section 8: Contact CTA */}
      <QuoteCTA />
    </PageTransition>
  );
}
