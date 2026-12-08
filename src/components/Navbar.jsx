import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Check, ChevronDown, Globe, Menu, X } from 'lucide-react';
import logoWhite from '../assets/icons/logo-full-white.png';
import { useLanguage } from '../i18n/LanguageContext';
import { useUI } from '../context/UIContext';
import { EASE_INDUSTRIAL } from '../animations/motionVariants';
import './Navbar.css';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const langMenuRef = useRef(null);
  const langBtnRef = useRef(null);
  const location = useLocation();
  const { language, setLanguage, languages, currentLanguage, isRtl, t } = useLanguage();
  const { prefersReducedMotion } = useUI();

  const navItems = [
    { to: '/', label: t.nav.home, end: true },
    { to: '/about', label: t.nav.about },
    { to: '/products', label: t.nav.products },
    { to: '/industries', label: t.nav.industries },
    { to: '/capabilities', label: t.nav.capabilities },
    { to: '/contact', label: t.nav.contact },
  ];

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 36);
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(docHeight > 0 ? Math.min(1, Math.max(0, y / docHeight)) : 0);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [location.pathname]);

  useEffect(() => {
    setMobileOpen(false);
    setLangOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  useEffect(() => {
    if (!langOpen) return undefined;

    const handlePointerDown = (event) => {
      if (langMenuRef.current && !langMenuRef.current.contains(event.target)) {
        setLangOpen(false);
      }
    };

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setLangOpen(false);
        langBtnRef.current?.focus();
      }
    };

    document.addEventListener('pointerdown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('pointerdown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [langOpen]);

  const handleSelectLanguage = (code) => {
    setLanguage(code);
    setLangOpen(false);
  };

  return (
    <motion.header
      className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}
      initial={prefersReducedMotion ? false : { opacity: 0, y: -14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55, ease: EASE_INDUSTRIAL }}
    >
      <div className="container navbar__inner">
        <Link to="/" className="navbar__brand" aria-label={t.nav.home}>
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, x: isRtl ? 14 : -14 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.08, ease: EASE_INDUSTRIAL }}
          >
            <img
              src={logoWhite}
              alt="Metalco Extrusions Global LLP"
              className="navbar__logo"
              width="176"
              height="55"
            />
          </motion.div>
        </Link>

        <nav className="navbar__links" aria-label={t.nav.home}>
          {navItems.map((item, idx) => (
            <motion.div
              key={item.to}
              initial={prefersReducedMotion ? false : { opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.42, delay: 0.1 + idx * 0.035, ease: EASE_INDUSTRIAL }}
            >
              <NavLink
                to={item.to}
                end={item.end}
                className={({ isActive }) =>
                  `navbar__link ${isActive ? 'navbar__link--active' : ''}`
                }
              >
                <span>{item.label}</span>
                <span className="navbar__indicator" aria-hidden="true" />
              </NavLink>
            </motion.div>
          ))}
        </nav>

        <motion.div
          className="navbar__actions"
          initial={prefersReducedMotion ? false : { opacity: 0, y: -6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.24, ease: EASE_INDUSTRIAL }}
        >
          <div className="lang-switcher" ref={langMenuRef}>
            <button
              ref={langBtnRef}
              type="button"
              className={`lang-switcher__trigger ${langOpen ? 'lang-switcher__trigger--open' : ''}`}
              aria-haspopup="listbox"
              aria-expanded={langOpen}
              aria-label={`${t.nav.languageLabel}: ${currentLanguage.nativeName}`}
              onClick={() => setLangOpen((prev) => !prev)}
            >
              <Globe size={15} className="lang-switcher__globe" aria-hidden="true" />
              <span className="lang-switcher__code">{currentLanguage.badge}</span>
              <ChevronDown
                size={13}
                className={`lang-switcher__chevron ${langOpen ? 'lang-switcher__chevron--open' : ''}`}
                aria-hidden="true"
              />
            </button>

            <AnimatePresence>
              {langOpen && (
                <motion.div
                  className="lang-switcher__menu"
                  role="listbox"
                  aria-label={t.nav.languageLabel}
                  initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 10, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 6, scale: 0.96 }}
                  transition={{ duration: 0.2, ease: EASE_INDUSTRIAL }}
                >
                  <div className="lang-switcher__header">
                    <span className="tech-label">{t.nav.languageLabel}</span>
                    <span className="tech-label">{languages.length}</span>
                  </div>
                  <div className="lang-switcher__list">
                    {languages.map((item) => {
                      const active = item.code === language;
                      return (
                        <button
                          key={item.code}
                          type="button"
                          role="option"
                          aria-selected={active}
                          dir={item.dir}
                          className={`lang-switcher__option ${active ? 'lang-switcher__option--active' : ''}`}
                          onClick={() => handleSelectLanguage(item.code)}
                        >
                          <span className="lang-switcher__opt-code">{item.badge}</span>
                          <span className="lang-switcher__opt-name">{item.nativeName}</span>
                          {active && <Check size={14} className="lang-switcher__opt-check" aria-hidden="true" />}
                        </button>
                      );
                    })}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <Link to="/contact" className="btn btn--primary btn--sm navbar__cta">
            <span>{t.nav.requestQuote}</span>
            <ArrowUpRight size={15} strokeWidth={2.2} className="navbar__cta-arrow rtl-flip" />
          </Link>

          <button
            type="button"
            className="navbar__toggle"
            aria-label={mobileOpen ? t.nav.closeMenu : t.nav.openMenu}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            onClick={() => setMobileOpen((prev) => !prev)}
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </motion.div>
      </div>

      <span
        className="navbar__progress"
        style={{ transform: `scaleX(${scrollProgress})` }}
        aria-hidden="true"
      />

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-nav-drawer"
            className="navbar__mobile"
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: -14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -14 }}
            transition={{ duration: 0.28, ease: EASE_INDUSTRIAL }}
          >
            <div className="container navbar__mobile-inner">
              <div className="navbar__mobile-links">
                {navItems.map((item, idx) => (
                  <motion.div
                    key={item.to}
                    initial={prefersReducedMotion ? false : { opacity: 0, x: isRtl ? 14 : -14 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.28, delay: 0.04 * idx, ease: EASE_INDUSTRIAL }}
                  >
                    <NavLink
                      to={item.to}
                      end={item.end}
                      className={({ isActive }) =>
                        `navbar__mobile-link ${isActive ? 'navbar__mobile-link--active' : ''}`
                      }
                    >
                      <span className="tech-label">0{idx + 1}</span>
                      <span>{item.label}</span>
                    </NavLink>
                  </motion.div>
                ))}
              </div>

              <div className="navbar__mobile-foot">
                <div className="navbar__mobile-langs">
                  <span className="tech-label">{t.nav.languageLabel}</span>
                  <div className="navbar__mobile-lang-grid" role="group" aria-label={t.nav.languageLabel}>
                    {languages.map((item) => {
                      const active = item.code === language;
                      return (
                        <button
                          key={item.code}
                          type="button"
                          dir={item.dir}
                          className={`navbar__mobile-lang-btn ${active ? 'navbar__mobile-lang-btn--active' : ''}`}
                          onClick={() => setLanguage(item.code)}
                        >
                          <span className="navbar__mobile-lang-code">{item.badge}</span>
                          <span>{item.nativeName}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <Link to="/contact" className="btn btn--accent navbar__cta-mobile" style={{ width: '100%' }}>
                  <span>{t.nav.requestQuote}</span>
                  <ArrowUpRight size={16} className="navbar__cta-arrow rtl-flip" />
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
