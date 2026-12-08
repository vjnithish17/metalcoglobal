import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, ChevronDown, Info, Search, SlidersHorizontal, X } from 'lucide-react';
import PageTransition from '../components/PageTransition';
import PageBackdrop from '../components/PageBackdrop';
import ProductCard from '../components/ProductCard';
import QuoteCTA from '../components/QuoteCTA';
import {
  ALUMINIUM_GRADES,
  CATALOGUE_PRODUCTS,
  PRODUCT_CATEGORIES,
  STAINLESS_GRADES,
} from '../data/products';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { useUI } from '../context/UIContext';
import { useLanguage } from '../i18n/LanguageContext';
import { fadeUpVariants, staggerContainerVariants } from '../animations/motionVariants';
import './Products.css';

export default function Products() {
  const { prefersReducedMotion } = useUI();
  const { t, getProductCopy } = useLanguage();
  const pp = t.productsPage;

  useDocumentTitle(pp.pageTitle, pp.lead);

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedGrade, setSelectedGrade] = useState('');
  const [gradesOpen, setGradesOpen] = useState(false);

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return CATALOGUE_PRODUCTS.filter((product) => {
      const copy = getProductCopy(product);
      const matchesCategory =
        selectedCategory === 'all' || product.category === selectedCategory;

      const matchesGrade =
        !selectedGrade ||
        (Array.isArray(product.grades) && product.grades.includes(selectedGrade));

      const matchesSearch =
        !q ||
        product.title.toLowerCase().includes(q) ||
        copy.title.toLowerCase().includes(q) ||
        product.form.toLowerCase().includes(q) ||
        copy.form.toLowerCase().includes(q) ||
        product.shortDescription.toLowerCase().includes(q) ||
        copy.shortDescription.toLowerCase().includes(q) ||
        (product.grades && product.grades.some((g) => g.toLowerCase().includes(q)));

      return matchesCategory && matchesGrade && matchesSearch;
    });
  }, [searchQuery, selectedCategory, selectedGrade, getProductCopy]);

  const coreFiltered = filteredProducts.filter((p) => p.category !== 'catalogue-forms');
  const brochureFiltered = filteredProducts.filter((p) => p.category === 'catalogue-forms');

  const clearFilters = () => {
    setSearchQuery('');
    setSelectedCategory('all');
    setSelectedGrade('');
  };

  const hasActiveFilters = searchQuery || selectedCategory !== 'all' || selectedGrade;

  return (
    <PageTransition>
      {/* Dark Cinematic Header */}
      <section className="page-hero">
        <PageBackdrop variant="products" />
        <div className="page-hero__grid" aria-hidden="true" />
        <div className="container" style={{ position: 'relative', zIndex: 2 }}>
          <motion.div
            initial={prefersReducedMotion ? false : 'hidden'}
            animate="visible"
            variants={fadeUpVariants}
          >
            <span className="eyebrow">{pp.eyebrow}</span>
            <h1 className="heading-xl products-hero__title">{pp.heading}</h1>
            <p className="lead products-hero__lead">{pp.lead}</p>
          </motion.div>
        </div>
      </section>

      {/* Light Silver-White Catalogue Discovery Section */}
      <section className="section surface-light products-catalogue">
        <div className="container">
          {/* Search & Category Controls */}
          <div className="products-controls">
            <div className="products-search">
              <Search size={18} className="products-search__icon" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={pp.searchPlaceholder}
                aria-label={pp.searchAria}
                className="products-search__input"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label={pp.clearSearch}
                  className="products-search__clear"
                >
                  <X size={15} />
                </button>
              )}
            </div>

            <div className="products-tabs" role="tablist" aria-label={pp.eyebrow}>
              {PRODUCT_CATEGORIES.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={selectedCategory === cat.id}
                  className={`products-tab ${
                    selectedCategory === cat.id ? 'products-tab--active' : ''
                  }`}
                  onClick={() => setSelectedCategory(cat.id)}
                >
                  {pp.categories?.[cat.id] || cat.label}
                </button>
              ))}
            </div>
          </div>

          {/* Alloy Grade Filter Panel */}
          <div className="products-grades">
            <div className="products-grades__head">
              <button
                type="button"
                className="products-grades__toggle"
                aria-expanded={gradesOpen}
                onClick={() => setGradesOpen((o) => !o)}
              >
                <SlidersHorizontal size={15} />
                <span className="tech-label">
                  {pp.gradeFilterToggle} ({ALUMINIUM_GRADES.length} Al · {STAINLESS_GRADES.length} SS)
                </span>
                {selectedGrade && (
                  <span className="grade-chip products-grade--active">{selectedGrade}</span>
                )}
                <ChevronDown
                  size={15}
                  className={`products-grades__chev ${gradesOpen ? 'products-grades__chev--open' : ''}`}
                />
              </button>

              <div className="products-grades__meta-right">
                <span className="tech-label">
                  {pp.showingPrefix} {filteredProducts.length} {pp.showingMiddle}{' '}
                  {CATALOGUE_PRODUCTS.length}
                </span>
                {hasActiveFilters && (
                  <button type="button" onClick={clearFilters} className="products-reset">
                    {pp.resetFilters}
                  </button>
                )}
              </div>
            </div>

            <AnimatePresence initial={false}>
              {gradesOpen && (
                <motion.div
                  initial={prefersReducedMotion ? false : { opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                  style={{ overflow: 'hidden' }}
                >
                  <div className="products-grades__groups">
                    <div className="products-grades__group">
                      <span className="tech-label">{pp.alGradesLabel}</span>
                      <div className="products-grades__chips">
                        {ALUMINIUM_GRADES.map((grade) => (
                          <button
                            key={grade}
                            type="button"
                            onClick={() =>
                              setSelectedGrade((prev) => (prev === grade ? '' : grade))
                            }
                            className={`grade-chip ${
                              selectedGrade === grade ? 'products-grade--active' : ''
                            }`}
                          >
                            {grade}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="products-grades__group">
                      <span className="tech-label">{pp.ssGradesLabel}</span>
                      <div className="products-grades__chips">
                        {STAINLESS_GRADES.map((grade) => (
                          <button
                            key={grade}
                            type="button"
                            onClick={() =>
                              setSelectedGrade((prev) => (prev === grade ? '' : grade))
                            }
                            className={`grade-chip ${
                              selectedGrade === grade ? 'products-grade--active' : ''
                            }`}
                          >
                            {grade}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            <div className="products-disclaimer" role="note">
              <Info size={15} />
              <p>{pp.disclaimer}</p>
            </div>
          </div>

          {/* Results */}
          {filteredProducts.length === 0 ? (
            <div className="products-empty">
              <h2 className="heading-md">{pp.noResultsTitle}</h2>
              <p className="lead">{pp.noResultsText}</p>
              <button type="button" onClick={clearFilters} className="btn btn--primary">
                {pp.showAllBtn}
              </button>
            </div>
          ) : (
            <>
              {coreFiltered.length > 0 && (
                <div className="products-group">
                  <div className="products-group__head">
                    <div>
                      <span className="eyebrow">{pp.coreEyebrow}</span>
                      <h2 className="heading-md">{pp.coreTitle}</h2>
                    </div>
                    <span className="tech-label">
                      {coreFiltered.length} {pp.categoriesCountLabel}
                    </span>
                  </div>

                  <motion.div
                    className="products-grid"
                    variants={staggerContainerVariants}
                    initial="hidden"
                    animate="visible"
                    key={`core-${selectedCategory}-${selectedGrade}-${searchQuery}`}
                  >
                    {coreFiltered.map((product, index) => (
                      <ProductCard key={product.id} product={product} index={index} />
                    ))}
                  </motion.div>
                </div>
              )}

              {brochureFiltered.length > 0 && (
                <div className="products-group products-group--brochure">
                  <div className="products-group__head">
                    <div>
                      <span className="eyebrow eyebrow--warm">{pp.brochureEyebrow}</span>
                      <h2 className="heading-md">{pp.brochureTitle}</h2>
                    </div>
                    <span className="tech-label">
                      {brochureFiltered.length} {pp.formsCountLabel}
                    </span>
                  </div>

                  <motion.div
                    className="products-grid"
                    variants={staggerContainerVariants}
                    initial="hidden"
                    animate="visible"
                    key={`brochure-${selectedCategory}-${selectedGrade}-${searchQuery}`}
                  >
                    {brochureFiltered.map((product, index) => (
                      <ProductCard
                        key={product.id}
                        product={product}
                        index={coreFiltered.length + index}
                      />
                    ))}
                  </motion.div>
                </div>
              )}
            </>
          )}
        </div>
      </section>

      {/* Metallic Grey Technical Alloy Reference Strip */}
      <section className="section surface-metallic products-reference">
        <div className="container products-reference__grid">
          <div className="products-reference__block">
            <span className="eyebrow">{pp.refEyebrow}</span>
            <h2 className="heading-md" style={{ marginBottom: '0.75rem' }}>
              {pp.refTitle}
            </h2>
            <p className="lead" style={{ fontSize: '0.96rem', marginBottom: '1.25rem' }}>
              {pp.refText}
            </p>
            <div className="products-grades__chips">
              {ALUMINIUM_GRADES.map((g) => (
                <button
                  key={g}
                  type="button"
                  onClick={() => {
                    setSelectedGrade(g);
                    setGradesOpen(true);
                    window.scrollTo({ top: 320, behavior: 'smooth' });
                  }}
                  className={`grade-chip ${selectedGrade === g ? 'products-grade--active' : ''}`}
                >
                  {g}
                </button>
              ))}
            </div>
          </div>

          <div className="products-reference__block">
            <span className="eyebrow eyebrow--warm">{pp.ssRefEyebrow}</span>
            <h2 className="heading-md" style={{ marginBottom: '0.75rem' }}>
              {pp.ssRefTitle}
            </h2>
            <p className="lead" style={{ fontSize: '0.96rem', marginBottom: '1.25rem' }}>
              {pp.ssRefText}
            </p>
            <div className="products-grades__chips" style={{ marginBottom: '1.5rem' }}>
              {STAINLESS_GRADES.map((g) => (
                <button
                  key={g}
                  type="button"
                  onClick={() => {
                    setSelectedGrade(g);
                    setGradesOpen(true);
                    window.scrollTo({ top: 320, behavior: 'smooth' });
                  }}
                  className={`grade-chip ${selectedGrade === g ? 'products-grade--active' : ''}`}
                >
                  {g}
                </button>
              ))}
            </div>
            <Link to="/capabilities" className="btn btn--primary btn--sm">
              <span>{pp.viewCapabilitiesBtn}</span>
              <ArrowUpRight size={15} className="rtl-flip" />
            </Link>
          </div>
        </div>
      </section>

      <QuoteCTA eyebrow={pp.ctaEyebrow} heading={pp.ctaHeading} supportingText={pp.ctaText} />
    </PageTransition>
  );
}
