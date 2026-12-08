import { lazy, Suspense, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowDown, ArrowUpRight, CheckCircle2, Globe2, Layers, ShieldCheck } from 'lucide-react';
import { COMPANY } from '../data/company';
import { EASE_INDUSTRIAL } from '../animations/motionVariants';
import { gsap, ScrollTrigger } from '../animations/gsapConfig';
import { useUI } from '../context/UIContext';
import { useLanguage } from '../i18n/LanguageContext';
import heroFallbackImg from '../assets/images/facility/hero-fallback.jpg';
import './Hero.css';

const HeroScene = lazy(() => import('../three/HeroScene'));

const TRUST_ICONS = {
  supply: ShieldCheck,
  range: Layers,
  quality: CheckCircle2,
  global: Globe2,
};

export default function Hero() {
  const heroRef = useRef(null);
  const contentRef = useRef(null);
  const scrollProgressRef = useRef(0);
  const { prefersReducedMotion } = useUI();
  const { t } = useLanguage();

  useEffect(() => {
    if (prefersReducedMotion || !heroRef.current) return undefined;

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: heroRef.current,
        start: 'top top',
        end: 'bottom top',
        scrub: true,
        onUpdate: (self) => {
          scrollProgressRef.current = self.progress;
        },
      });

      if (contentRef.current) {
        gsap.to(contentRef.current, {
          y: -46,
          opacity: 0.22,
          ease: 'none',
          scrollTrigger: {
            trigger: heroRef.current,
            start: '20% top',
            end: 'bottom top',
            scrub: true,
          },
        });
      }
    }, heroRef);

    return () => ctx.revert();
  }, [prefersReducedMotion]);

  return (
    <section ref={heroRef} className="hero" aria-label={t.hero.eyebrow}>
      <Suspense
        fallback={
          <div className="hero-scene__fallback">
            <img
              src={heroFallbackImg}
              alt={t.about.heroImgCaptionTitle}
              className="hero-scene__fallback-img"
            />
            <div className="hero-scene__vignette" aria-hidden="true" />
          </div>
        }
      >
        <HeroScene scrollProgressRef={scrollProgressRef} />
      </Suspense>

      <div className="hero__grid-overlay" aria-hidden="true" />

      <div className="container hero__container">
        <div ref={contentRef} className="hero__content">
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: EASE_INDUSTRIAL }}
          >
            <span className="eyebrow">{t.hero.eyebrow}</span>
          </motion.div>

          <h1 className="hero__title">
            <motion.span
              className="hero__title-line"
              initial={prefersReducedMotion ? false : { opacity: 0, y: 36 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.08, ease: EASE_INDUSTRIAL }}
            >
              {t.hero.line1}
            </motion.span>
            <motion.span
              className="hero__title-line hero__title-line--metallic"
              initial={prefersReducedMotion ? false : { opacity: 0, y: 36 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.18, ease: EASE_INDUSTRIAL }}
            >
              {t.hero.line2}
            </motion.span>
          </h1>

          <motion.p
            className="hero__subtitle"
            initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3, ease: EASE_INDUSTRIAL }}
          >
            {t.hero.supporting}
          </motion.p>

          <motion.div
            className="hero__actions"
            initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4, ease: EASE_INDUSTRIAL }}
          >
            <Link to="/products" className="btn btn--primary">
              <span>{t.common.exploreProducts}</span>
              <ArrowUpRight size={17} className="rtl-flip" />
            </Link>
            <Link to="/contact" className="btn btn--ghost">
              <span>{t.common.partnerWithUs}</span>
            </Link>
          </motion.div>
        </div>

        <motion.div
          className="hero__bottom"
          initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.52, ease: EASE_INDUSTRIAL }}
        >
          <ul className="hero__trust" aria-label={t.hero.eyebrow}>
            {COMPANY.hero.trustIndicators.map((item) => {
              const Icon = TRUST_ICONS[item.id] || ShieldCheck;
              return (
                <li key={item.id} className="hero__trust-item">
                  <Icon size={16} className="hero__trust-icon" />
                  <span>{t.hero.trust?.[item.id] || item.label}</span>
                </li>
              );
            })}
          </ul>

          <a href="#core-offerings" className="hero__scroll-cue" aria-label={t.common.scrollToExplore}>
            <span className="tech-label">{t.common.scrollToExplore}</span>
            <span className="hero__scroll-circle">
              <ArrowDown size={14} />
            </span>
          </a>
        </motion.div>
      </div>
    </section>
  );
}
