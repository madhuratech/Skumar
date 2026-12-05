import { useCallback, useEffect, useState } from 'react';
import Header from './components/Header';
import HeroCarousel from './components/HeroCarousel';
import AboutSection from './components/AboutSection';
import ProductsSection from './components/ProductsSection';
import SolutionsSection from './components/SolutionsSection';
import WhyChooseUsSection from './components/WhyChooseUsSection';
import GlobalPresenceSection from './components/GlobalPresenceSection';
import NewsSection from './components/NewsSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import ProductDetailPage from './components/ProductDetailPage';
import ProductsCatalogPage from './components/ProductsCatalogPage';

function parseRoute(hash) {
  const clean = (hash || '').replace(/^#/, '');
  if (clean.startsWith('/product/')) {
    return { type: 'product', slug: clean.slice('/product/'.length) };
  }
  if (clean.startsWith('/category/')) {
    return { type: 'category', slug: clean.slice('/category/'.length) };
  }
  if (clean === '/products') {
    return { type: 'products' };
  }
  return { type: 'home', anchor: clean || 'home' };
}

export default function App() {
  const [route, setRoute] = useState(() => parseRoute(window.location.hash));

  useEffect(() => {
    const onHashChange = () => {
      setRoute(parseRoute(window.location.hash));
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const handleNavigate = useCallback((href, e) => {
    if (!href) return;
    if (href.startsWith('#/')) {
      if (e) e.preventDefault();
      window.location.hash = href;
      setRoute(parseRoute(href));
      return;
    }
    if (href.startsWith('#')) {
      if (e) e.preventDefault();
      const anchor = href.slice(1);
      window.location.hash = href;
      setRoute({ type: 'home', anchor });
      setTimeout(() => {
        if (anchor === 'home') {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        } else {
          const el = document.getElementById(anchor);
          if (el) el.scrollIntoView({ behavior: 'smooth' });
        }
      }, 60);
    }
  }, []);

  return (
    <div className="min-h-[1024px] flex flex-col" data-stitch-vh="min-h-[1024px]===min-h-screen">
      <Header onNavigate={handleNavigate} />

      <main id="home" className="flex-1">
        {route.type === 'product' && <ProductDetailPage slug={route.slug} onNavigate={handleNavigate} />}
        {route.type === 'category' && (
          <ProductsCatalogPage categorySlug={route.slug} onNavigate={handleNavigate} />
        )}
        {route.type === 'products' && <ProductsCatalogPage onNavigate={handleNavigate} />}
        {route.type === 'home' && (
          <>
            <HeroCarousel />
            <AboutSection />
            <ProductsSection onNavigate={handleNavigate} />
            <SolutionsSection />
            <WhyChooseUsSection />
            <GlobalPresenceSection />
            <NewsSection />
          </>
        )}
        <ContactSection />
      </main>

      <Footer onNavigate={handleNavigate} />
    </div>
  );
}
