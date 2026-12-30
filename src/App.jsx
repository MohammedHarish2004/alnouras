import { lazy, Suspense, useEffect } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import { HelmetProvider } from 'react-helmet-async';
import Header from './components/Header';
import Footer from './components/Footer';
import WhatsAppButton from './components/WhatsAppButton';
import PageSkeleton from './components/PageSkeleton';
import Home from './pages/Home';

const About = lazy(() => import('./pages/About'));
const Services = lazy(() => import('./pages/Services'));
const Equipments = lazy(() => import('./pages/Equipments'));
const Gallery = lazy(() => import('./pages/Gallery'));
const Contact = lazy(() => import('./pages/Contact'));

function ScrollToTop() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (!hash) {
      window.scrollTo({ top: 0, behavior: 'instant' });
    }
  }, [pathname, hash]);

  return null;
}

export default function App() {
  return (
    <HelmetProvider>
      <MotionConfig reducedMotion="user">
        <BrowserRouter>
          <ScrollToTop />
          <div className="flex min-h-screen flex-col bg-white text-[#17191D]">
            <Header />
            <main className="flex-1">
              <Routes>
                <Route path="/" element={<Home />} />
                <Route
                  path="/about"
                  element={
                    <Suspense fallback={<PageSkeleton />}>
                      <About />
                    </Suspense>
                  }
                />
                <Route
                  path="/services"
                  element={
                    <Suspense fallback={<PageSkeleton />}>
                      <Services />
                    </Suspense>
                  }
                />
                <Route
                  path="/equipments"
                  element={
                    <Suspense fallback={<PageSkeleton />}>
                      <Equipments />
                    </Suspense>
                  }
                />
                <Route
                  path="/gallery"
                  element={
                    <Suspense fallback={<PageSkeleton />}>
                      <Gallery />
                    </Suspense>
                  }
                />
                <Route
                  path="/contact"
                  element={
                    <Suspense fallback={<PageSkeleton />}>
                      <Contact />
                    </Suspense>
                  }
                />
                <Route path="*" element={<Home />} />
              </Routes>
            </main>
            <Footer />
            <WhatsAppButton />
          </div>
        </BrowserRouter>
      </MotionConfig>
    </HelmetProvider>
  );
}
