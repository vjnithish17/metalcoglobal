import { lazy, Suspense, useEffect } from 'react';
import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Loader from './components/Loader';
import IntroLoader from './components/IntroLoader';
import { UIProvider } from './context/UIContext';
import { LanguageProvider, useLanguage } from './i18n/LanguageContext';
import { configureGSAP } from './animations/gsapConfig';
import { useLenis } from './hooks/useLenis';

const Home = lazy(() => import('./pages/Home'));
const About = lazy(() => import('./pages/About'));
const Products = lazy(() => import('./pages/Products'));
const ProductDetails = lazy(() => import('./pages/ProductDetails'));
const Industries = lazy(() => import('./pages/Industries'));
const Capabilities = lazy(() => import('./pages/Capabilities'));
const Contact = lazy(() => import('./pages/Contact'));

configureGSAP();

function ScrollToTop() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (!hash) {
      window.scrollTo(0, 0);
    }
  }, [pathname, hash]);

  return null;
}

function AppShell() {
  useLenis();
  const location = useLocation();
  const { t, dir } = useLanguage();

  return (
    <div className="app-root" dir={dir}>
      <IntroLoader />
      <ScrollToTop />
      <Navbar />
      <main id="main-content">
        <Suspense fallback={<Loader label={t.common.loading} />}>
          <AnimatePresence mode="wait">
            <Routes location={location} key={location.pathname}>
              <Route path="/" element={<Home />} />
              <Route path="/about" element={<About />} />
              <Route path="/products" element={<Products />} />
              <Route path="/products/:slug" element={<ProductDetails />} />
              <Route path="/industries" element={<Industries />} />
              <Route path="/capabilities" element={<Capabilities />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </AnimatePresence>
        </Suspense>
      </main>
      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <LanguageProvider>
      <UIProvider>
        <AppShell />
      </UIProvider>
    </LanguageProvider>
  );
}
