import { useEffect, useRef, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowUpRight,
  CheckCircle2,
  Info,
  Send,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import PageTransition from '../components/PageTransition';
import PageBackdrop from '../components/PageBackdrop';
import ProductCard from '../components/ProductCard';
import SafeImage from '../components/SafeImage';
import { getProductBySlug, getRelatedProducts } from '../data/products';
import { COMPANY } from '../data/company';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { useUI } from '../context/UIContext';
import { useLanguage } from '../i18n/LanguageContext';
import { fadeUpVariants } from '../animations/motionVariants';
import '../components/ContactForm.css';
import './ProductDetails.css';

export default function ProductDetails() {
  const { slug } = useParams();
  const rawProduct = getProductBySlug(slug);
  const related = getRelatedProducts(rawProduct, 3);
  const { prefersReducedMotion } = useUI();
  const { t, getProductCopy } = useLanguage();
  const pd = t.productDetail;

  const product = getProductCopy(rawProduct);

  useDocumentTitle(
    product
      ? `${product.title} | Metalco Extrusions Global LLP`
      : `${pd.notFoundTitle} | Metalco Extrusions Global LLP`,
    product?.shortDescription
  );

  const imgBoxRef = useRef(null);
  const rafRef = useRef(0);
  const [zoomed, setZoomed] = useState(false);
  const [activeImgIdx, setActiveImgIdx] = useState(0);

  // Interactive Product Enquiry fields
  const [selectedGrade, setSelectedGrade] = useState('');
  const [temper, setTemper] = useState('');
  const [size, setSize] = useState('');
  const [quantity, setQuantity] = useState('');
  const [requirements, setRequirements] = useState('');
  const [enquiryBanner, setEnquiryBanner] = useState(null);

  useEffect(() => {
    setActiveImgIdx(0);
    setZoomed(false);
    setEnquiryBanner(null);
    setSelectedGrade('');
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [slug]);

  if (!product) {
    return (
      <PageTransition>
        <section className="page-hero">
          <PageBackdrop variant="product-details" />
          <div className="page-hero__grid" aria-hidden="true" />
          <div className="container" style={{ position: 'relative', zIndex: 2 }}>
            <span className="eyebrow">{pd.breadcrumbProducts}</span>
            <h1 className="heading-lg" style={{ marginBottom: '1rem' }}>
              {pd.notFoundTitle}
            </h1>
            <p className="lead" style={{ marginBottom: '2rem' }}>
              {pd.notFoundText}
            </p>
            <Link to="/products" className="btn btn--primary">
              <ArrowLeft size={16} className="rtl-flip" />
              <span>{pd.backToProducts}</span>
            </Link>
          </div>
        </section>
      </PageTransition>
    );
  }

  const galleryImages =
    product.gallery && product.gallery.length > 0 ? product.gallery : [product.image];
  const currentImage = galleryImages[activeImgIdx] || product.image;

  const translatedApplications = (product.applications || []).map((appName) => {
    const key = String(appName).toLowerCase();
    return t.industriesData?.[key]?.name || appName;
  });

  const handleMouseMove = (e) => {
    if (prefersReducedMotion || !imgBoxRef.current) return;
    const clientX = e.clientX;
    const clientY = e.clientY;

    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    rafRef.current = requestAnimationFrame(() => {
      const node = imgBoxRef.current;
      if (!node) return;
      const rect = node.getBoundingClientRect();
      const x = Math.max(0, Math.min(1, (clientX - rect.left) / rect.width));
      const y = Math.max(0, Math.min(1, (clientY - rect.top) / rect.height));
      node.style.setProperty('--rx', `${((0.5 - y) * 6).toFixed(2)}deg`);
      node.style.setProperty('--ry', `${((x - 0.5) * 8).toFixed(2)}deg`);
      node.style.setProperty('--mx', `${(x * 100).toFixed(1)}%`);
      node.style.setProperty('--my', `${(y * 100).toFixed(1)}%`);
    });
  };

  const handleMouseLeave = () => {
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    const node = imgBoxRef.current;
    if (!node) return;
    node.style.setProperty('--rx', '0deg');
    node.style.setProperty('--ry', '0deg');
    node.style.setProperty('--mx', '50%');
    node.style.setProperty('--my', '50%');
  };

  const handleEnquiryPreview = (e) => {
    e.preventDefault();
    if (!selectedGrade && !size.trim() && !requirements.trim()) {
      setEnquiryBanner({ valid: false, grade: '' });
      return;
    }
    setEnquiryBanner({ valid: true, grade: selectedGrade });
  };

  const enquiryValid = enquiryBanner ? enquiryBanner.valid : true;
  const enquiryNote = enquiryBanner
    ? enquiryBanner.valid
      ? `${pd.previewSuccessStart} ${product.title}${
          enquiryBanner.grade ? ` (${pd.alloyLabel}: ${enquiryBanner.grade})` : ''
        }. ${pd.previewSuccessEnd} ${COMPANY.contact.email}.`
      : pd.previewEmptyError
    : '';

  return (
    <PageTransition>
      {/* Dark Cinematic Product Viewer Header */}
      <section className="page-hero product-detail-hero">
        <PageBackdrop variant="product-details" />
        <div className="page-hero__grid" aria-hidden="true" />
        <div className="container" style={{ position: 'relative', zIndex: 2 }}>
          <div className="product-detail__nav-bar">
            <nav className="product-detail__breadcrumb" aria-label="Breadcrumb">
              <Link to="/">{pd.breadcrumbHome}</Link>
              <span aria-hidden="true">/</span>
              <Link to="/products">{pd.breadcrumbProducts}</Link>
              <span aria-hidden="true">/</span>
              <span aria-current="page">{product.title}</span>
            </nav>

            <Link to="/products" className="product-detail__back">
              <ArrowLeft size={15} className="rtl-flip" />
              <span>{pd.backToProducts}</span>
            </Link>
          </div>

          <div className="product-detail__top">
            <motion.div
              className="product-detail__media-col"
              initial={prefersReducedMotion ? false : 'hidden'}
              animate="visible"
              variants={fadeUpVariants}
            >
              <div
                ref={imgBoxRef}
                className={`product-detail__viewer ${
                  zoomed ? 'product-detail__viewer--zoomed' : ''
                }`}
                onMouseMove={handleMouseMove}
                onMouseLeave={handleMouseLeave}
              >
                <SafeImage
                  key={currentImage}
                  src={currentImage}
                  alt={product.title}
                  className="product-detail__img"
                  loading="eager"
                />
                <div className="product-detail__viewer-light" aria-hidden="true" />
                <button
                  type="button"
                  onClick={() => setZoomed((z) => !z)}
                  className="product-detail__zoom-btn"
                  aria-label={zoomed ? pd.resetZoom : pd.inspectTexture}
                >
                  {zoomed ? <ZoomOut size={16} /> : <ZoomIn size={16} />}
                  <span>{zoomed ? pd.resetZoom : pd.inspectTexture}</span>
                </button>
              </div>

              {galleryImages.length > 1 && (
                <div className="product-detail__thumbs" role="group" aria-label={product.title}>
                  {galleryImages.map((img, i) => (
                    <button
                      key={`${product.slug}-thumb-${i}`}
                      type="button"
                      onClick={() => {
                        setActiveImgIdx(i);
                        setZoomed(false);
                      }}
                      className={`product-detail__thumb ${
                        activeImgIdx === i ? 'product-detail__thumb--active' : ''
                      }`}
                      aria-label={`${product.title} ${i + 1}`}
                    >
                      <SafeImage src={img} alt="" loading="lazy" />
                    </button>
                  ))}
                </div>
              )}
            </motion.div>

            <motion.div
              className="product-detail__info"
              initial={prefersReducedMotion ? false : 'hidden'}
              animate="visible"
              variants={fadeUpVariants}
              custom={0.1}
            >
              <div className="product-detail__tags">
                <span className="eyebrow" style={{ marginBottom: 0 }}>
                  {product.categoryLabel}
                </span>
                <span className="grade-chip">
                  {product.category === 'catalogue-forms'
                    ? t.productsPage.sourceBrochureTag
                    : product.source === 'core'
                    ? t.productsPage.sourceCoreTag
                    : t.productsPage.sourceWebsiteTag}
                </span>
              </div>

              <h1 className="heading-lg product-detail__title">{product.title}</h1>
              <p className="lead product-detail__overview">{product.overview}</p>

              <div className="product-detail__specs-box">
                <div className="product-detail__spec-row">
                  <span className="tech-label">{pd.materialForm}</span>
                  <strong>{product.form}</strong>
                </div>
                <div className="product-detail__spec-row">
                  <span className="tech-label">{pd.supportedApps}</span>
                  <strong>{translatedApplications.join(', ')}</strong>
                </div>
              </div>

              {product.highlights?.length > 0 && (
                <ul className="product-detail__highlights">
                  {product.highlights.map((item) => (
                    <li key={item}>
                      <CheckCircle2 size={16} />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              )}

              <div className="product-detail__cta-row">
                <a href="#product-enquiry" className="btn btn--primary">
                  <span>{t.common.requestQuote}</span>
                  <ArrowUpRight size={16} className="rtl-flip" />
                </a>
                <Link to="/capabilities" className="btn btn--ghost">
                  <span>{pd.cutToSizeBtn}</span>
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Light Silver-White Grades & Specification Enquiry */}
      <section className="section surface-light">
        <div className="container product-detail__lower">
          <div className="product-detail__grades-panel">
            <span className="eyebrow">{pd.gradesEyebrow}</span>
            <h2 className="heading-md" style={{ marginBottom: '0.75rem' }}>
              {pd.gradesHeading}
            </h2>
            <p className="lead" style={{ fontSize: '0.96rem', marginBottom: '1.35rem' }}>
              {pd.gradesSub}
            </p>

            <div className="product-detail__grades-grid">
              {product.grades.map((grade) => (
                <button
                  key={grade}
                  type="button"
                  onClick={() => setSelectedGrade(grade)}
                  className={`grade-chip product-detail__grade-btn ${
                    selectedGrade === grade ? 'product-detail__grade-btn--active' : ''
                  }`}
                >
                  {grade}
                </button>
              ))}
            </div>

            <div className="product-detail__note" role="note">
              <Info size={16} />
              <p>{pd.gradesDisclaimer}</p>
            </div>
          </div>

          <div id="product-enquiry" className="product-detail__enquiry-panel">
            <span className="eyebrow eyebrow--warm">{pd.enquiryEyebrow}</span>
            <h2 className="heading-md" style={{ marginBottom: '1.25rem' }}>
              {pd.enquiryHeadingPrefix} {product.title}
            </h2>

            <form onSubmit={handleEnquiryPreview} className="product-detail__form">
              <div className="product-detail__form-grid">
                <div className="contact-form__field">
                  <label htmlFor="pd-alloy" className="contact-form__label">
                    {pd.alloyLabel}
                  </label>
                  <select
                    id="pd-alloy"
                    value={selectedGrade}
                    onChange={(e) => setSelectedGrade(e.target.value)}
                    className="contact-form__input contact-form__select"
                  >
                    <option value="">{pd.alloyPlaceholder}</option>
                    {product.grades.map((g) => (
                      <option key={g} value={g}>
                        {g}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="contact-form__field">
                  <label htmlFor="pd-temper" className="contact-form__label">
                    {pd.temperLabel}
                  </label>
                  <input
                    id="pd-temper"
                    type="text"
                    placeholder={pd.temperPlaceholder}
                    value={temper}
                    onChange={(e) => setTemper(e.target.value)}
                    className="contact-form__input"
                  />
                </div>

                <div className="contact-form__field">
                  <label htmlFor="pd-size" className="contact-form__label">
                    {pd.sizeLabel}
                  </label>
                  <input
                    id="pd-size"
                    type="text"
                    placeholder={pd.sizePlaceholder}
                    value={size}
                    onChange={(e) => setSize(e.target.value)}
                    className="contact-form__input"
                  />
                </div>

                <div className="contact-form__field">
                  <label htmlFor="pd-qty" className="contact-form__label">
                    {pd.qtyLabel}
                  </label>
                  <input
                    id="pd-qty"
                    type="text"
                    placeholder={pd.qtyPlaceholder}
                    value={quantity}
                    onChange={(e) => setQuantity(e.target.value)}
                    className="contact-form__input"
                  />
                </div>
              </div>

              <div className="contact-form__field" style={{ marginTop: '1rem' }}>
                <label htmlFor="pd-req" className="contact-form__label">
                  {pd.reqLabel}
                </label>
                <textarea
                  id="pd-req"
                  rows={3}
                  placeholder={pd.reqPlaceholder}
                  value={requirements}
                  onChange={(e) => setRequirements(e.target.value)}
                  className="contact-form__input contact-form__textarea"
                />
              </div>

              {enquiryNote && (
                <div
                  role={enquiryValid ? 'status' : 'alert'}
                  className={`contact-form__feedback ${
                    enquiryValid ? 'contact-form__feedback--success' : 'contact-form__feedback--error'
                  }`}
                  style={{ marginTop: '1rem' }}
                >
                  <Info size={17} />
                  <p>{enquiryNote}</p>
                </div>
              )}

              <div className="product-detail__form-actions">
                <button type="submit" className="btn btn--primary">
                  <span>{pd.previewBtn}</span>
                  <Send size={15} className="rtl-flip" />
                </button>
                <Link
                  to={`/contact?product=${encodeURIComponent(rawProduct.title)}`}
                  className="btn btn--ghost"
                >
                  <span>{pd.fullFormBtn}</span>
                </Link>
              </div>
            </form>
          </div>
        </div>
      </section>

      {/* Metallic Grey Related Products Showcase */}
      {related.length > 0 && (
        <section className="section surface-metallic">
          <div className="container">
            <div className="home-section-head">
              <div>
                <span className="eyebrow">{pd.relatedEyebrow}</span>
                <h2 className="heading-md">{pd.relatedHeading}</h2>
              </div>
              <Link to="/products" className="btn btn--ghost btn--sm">
                <span>{t.common.allProducts}</span>
              </Link>
            </div>
            <div className="products-grid">
              {related.map((item, idx) => (
                <ProductCard key={item.id} product={item} index={idx} />
              ))}
            </div>
          </div>
        </section>
      )}
    </PageTransition>
  );
}
