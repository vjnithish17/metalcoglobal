import { Link } from 'react-router-dom';
import { Mail, MapPin, Phone, ArrowUpRight } from 'lucide-react';
import logoWhite from '../assets/icons/logo-full-white.png';
import { COMPANY } from '../data/company';
import { CORE_OFFERINGS } from '../data/products';
import { INDUSTRIES } from '../data/industries';
import { useLanguage } from '../i18n/LanguageContext';
import './Footer.css';

export default function Footer() {
  const { t, getProductCopy, getIndustryCopy } = useLanguage();

  return (
    <footer className="footer">
      <div className="container footer__grid">
        <div className="footer__brand">
          <Link to="/" aria-label="Metalco Extrusions Global LLP">
            <img
              src={logoWhite}
              alt={COMPANY.name}
              className="footer__logo"
              width="190"
              height="59"
              loading="lazy"
            />
          </Link>
          <p className="footer__summary">{t.footer.summary}</p>
          <div className="footer__hubs">
            <span className="tech-label">{t.footer.operatingAcross}</span>
            <p className="footer__hubs-list">{t.common.hubs.join(' · ')}</p>
          </div>
        </div>

        <div className="footer__col">
          <h3 className="footer__heading">{t.footer.navHeading}</h3>
          <ul className="footer__list">
            <li><Link to="/">{t.nav.home}</Link></li>
            <li><Link to="/about">{t.nav.about}</Link></li>
            <li><Link to="/products">{t.nav.products}</Link></li>
            <li><Link to="/industries">{t.nav.industries}</Link></li>
            <li><Link to="/capabilities">{t.nav.capabilities}</Link></li>
            <li><Link to="/contact">{t.nav.contact} / {t.nav.requestQuote}</Link></li>
          </ul>
        </div>

        <div className="footer__col">
          <h3 className="footer__heading">{t.footer.productsHeading}</h3>
          <ul className="footer__list">
            {CORE_OFFERINGS.map((item) => {
              const copy = getProductCopy(item);
              return (
                <li key={item.id}>
                  <Link to={`/products/${item.slug}`}>{copy.title}</Link>
                </li>
              );
            })}
          </ul>
        </div>

        <div className="footer__col">
          <h3 className="footer__heading">{t.footer.industriesHeading}</h3>
          <ul className="footer__list">
            {INDUSTRIES.map((ind) => {
              const copy = getIndustryCopy(ind);
              return (
                <li key={ind.id}>
                  <Link to={`/industries#${ind.id}`}>{copy.name}</Link>
                </li>
              );
            })}
          </ul>
        </div>

        <div className="footer__col footer__contact">
          <h3 className="footer__heading">{t.footer.headOfficeHeading}</h3>
          <ul className="footer__contact-list">
            <li>
              <Phone size={15} className="footer__icon" />
              <a href={COMPANY.contact.phoneHref} dir="ltr">{COMPANY.contact.phone}</a>
            </li>
            <li>
              <Mail size={15} className="footer__icon" />
              <a href={COMPANY.contact.emailHref} dir="ltr">{COMPANY.contact.email}</a>
            </li>
            <li>
              <MapPin size={15} className="footer__icon" />
              <address className="footer__address">
                {t.common.addressLines.map((line) => (
                  <span key={line}>
                    {line}
                    <br />
                  </span>
                ))}
              </address>
            </li>
          </ul>
          <Link to="/contact" className="btn btn--ghost btn--sm footer__quote-btn">
            <span>{t.nav.requestQuote}</span>
            <ArrowUpRight size={14} className="rtl-flip" />
          </Link>
        </div>
      </div>

      <div className="container footer__bottom">
        <p>{t.footer.copyright}</p>
        <p className="tech-label">{t.footer.locationTag}</p>
      </div>
    </footer>
  );
}
