import { useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import PageTransition from '../components/PageTransition';
import PageBackdrop from '../components/PageBackdrop';
import InteractiveImage from '../components/InteractiveImage';
import QuoteCTA from '../components/QuoteCTA';
import { INDUSTRIES } from '../data/industries';
import { CATALOGUE_PRODUCTS } from '../data/products';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { useUI } from '../context/UIContext';
import { useLanguage } from '../i18n/LanguageContext';
import { fadeUpVariants } from '../animations/motionVariants';
import './Industries.css';

const SURFACE_CYCLE = ['surface-light', 'surface-metallic', 'surface-navy'];

export default function Industries() {
  const { prefersReducedMotion } = useUI();
  const { t, getIndustryCopy, getProductCopy } = useLanguage();
  const ip = t.industriesPage;

  useDocumentTitle(ip.pageTitle, ip.lead);

  const location = useLocation();

  useEffect(() => {
    if (location.hash) {
      const target = document.getElementById(location.hash.replace('#', ''));
      if (target) {
        setTimeout(() => {
          target.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth', block: 'start' });
        }, 120);
      }
    }
  }, [location.hash, prefersReducedMotion]);

  const resolveConnectionLabel = (conn) => {
    const prod = CATALOGUE_PRODUCTS.find((p) => p.slug === conn.slug);
    return prod ? getProductCopy(prod).title : conn.label;
  };

  return (
    <PageTransition>
      <section className="page-hero">
        <PageBackdrop variant="industries" />
        <div className="page-hero__grid" aria-hidden="true" />
        <div className="container" style={{ position: 'relative', zIndex: 2 }}>
          <motion.div
            initial={prefersReducedMotion ? false : 'hidden'}
            animate="visible"
            variants={fadeUpVariants}
          >
            <span className="eyebrow">{ip.eyebrow}</span>
            <h1 className="heading-xl industries-hero__title">{ip.heading}</h1>
            <p className="lead industries-hero__lead">{ip.lead}</p>
          </motion.div>

          <nav className="industries-jump" aria-label={ip.eyebrow}>
            {INDUSTRIES.map((ind) => {
              const copy = getIndustryCopy(ind);
              return (
                <a key={ind.id} href={`#${ind.id}`} className="grade-chip">
                  {copy.name}
                </a>
              );
            })}
          </nav>
        </div>
      </section>

      <div className="industries-bands">
        {INDUSTRIES.map((ind, idx) => {
          const reversed = idx % 2 === 1;
          const surfaceClass = SURFACE_CYCLE[idx % SURFACE_CYCLE.length];
          const copy = getIndustryCopy(ind);
          const isNavy = surfaceClass === 'surface-navy';

          return (
            <section
              key={ind.id}
              id={ind.id}
              className={`section ${surfaceClass} industry-band ${
                reversed ? 'industry-band--reversed' : ''
              }`}
              style={isNavy ? { position: 'relative', overflow: 'hidden' } : undefined}
            >
              {isNavy && <PageBackdrop variant="industries" />}
              <motion.article
                className="container industry-band__grid"
                style={isNavy ? { position: 'relative', zIndex: 2 } : undefined}
                initial={prefersReducedMotion ? false : 'hidden'}
                whileInView="visible"
                viewport={{ once: true, amount: 0.05 }}
                variants={fadeUpVariants}
              >
                <div className="industry-band__media-stage">
                  <InteractiveImage
                    src={ind.image}
                    alt={copy.name}
                    badge={`${ind.code} · ${copy.name}`}
                    aspectRatio="4 / 3"
                    loading="lazy"
                    tiltStrength={6}
                    zoomScale={1.08}
                  />
                </div>

                <div className="industry-band__body">
                  <span className="eyebrow">{copy.tagline}</span>
                  <h2 className="heading-lg industry-band__title">{copy.name}</h2>
                  <p className="lead industry-band__desc">{copy.description}</p>

                  <div className="industry-band__connections">
                    <span className="tech-label">{ip.metalConnectionsLabel}</span>
                    <div className="industry-band__links">
                      {ind.metalConnections.map((conn) => (
                        <Link
                          key={conn.slug}
                          to={`/products/${conn.slug}`}
                          className="industry-band__product-link"
                        >
                          <span>{resolveConnectionLabel(conn)}</span>
                          <ArrowUpRight size={14} className="rtl-flip" />
                        </Link>
                      ))}
                    </div>
                  </div>

                  <div className="industry-band__grades">
                    <span className="tech-label">{ip.commonGradesLabel}</span>
                    <div className="industry-band__grade-list">
                      {ind.gradesHighlight.map((g) => (
                        <span key={g} className="grade-chip">
                          {g}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="industry-band__cta">
                    <Link to="/contact" className="btn btn--primary btn--sm">
                      <span>
                        {ip.enquirePrefix} {copy.name}
                      </span>
                      <ArrowUpRight size={15} className="rtl-flip" />
                    </Link>
                  </div>
                </div>
              </motion.article>
            </section>
          );
        })}
      </div>

      <QuoteCTA />
    </PageTransition>
  );
}
