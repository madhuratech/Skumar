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
import AboutPage from './components/AboutPage';
import SolutionsPage from './components/SolutionsPage';
import ServicesPage from './components/ServicesPage';
import ResourcesPage from './components/ResourcesPage';
import ContactPage from './components/ContactPage';
import { getProductBySlug } from './data/productsCatalog';

function getCurrentRoutePath() {
  const hash = window.location.hash || '';
  if (hash.startsWith('#/')) {
    return hash.slice(1);
  }
  const path = window.location.pathname || '/';
  return path;
}

function parseRoute(rawPath) {
  const clean = (rawPath || '/').replace(/\/+$/, '') || '/';
  if (clean.startsWith('/product/')) {
    return { type: 'product', slug: clean.slice('/product/'.length), path: clean };
  }
  if (clean.startsWith('/category/')) {
    return { type: 'category', slug: clean.slice('/category/'.length), path: clean };
  }
  if (clean === '/products') return { type: 'products', path: '/products' };
  if (clean === '/about') return { type: 'about', path: '/about' };
  if (clean === '/solutions') return { type: 'solutions', path: '/solutions' };
  if (clean === '/services') return { type: 'services', path: '/services' };
  if (clean === '/resources') return { type: 'resources', path: '/resources' };
  if (clean === '/contact') return { type: 'contact', path: '/contact' };
  return { type: 'home', path: '/' };
}

export default function App() {
  const [route, setRoute] = useState(() => parseRoute(getCurrentRoutePath()));

  useEffect(() => {
    const syncRoute = () => {
      setRoute(parseRoute(getCurrentRoutePath()));
    };
    window.addEventListener('popstate', syncRoute);
    window.addEventListener('hashchange', syncRoute);
    return () => {
      window.removeEventListener('popstate', syncRoute);
      window.removeEventListener('hashchange', syncRoute);
    };
  }, []);

  const handleNavigate = useCallback((href, e) => {
    if (!href) return;

    // In-page #contact scroll on current page
    if (href === '#contact') {
      if (e) e.preventDefault();
      const el = document.getElementById('contact');
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
        return;
      }
    }

    // Route paths (/about, /products, #/about, #/product/...)
    if (href.startsWith('#/') || href.startsWith('/')) {
      if (e) e.preventDefault();
      const targetPath = href.startsWith('#/') ? href.slice(1) : href;
      window.history.pushState({}, '', targetPath);
      setRoute(parseRoute(targetPath));
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    // Home section anchors (#home, #about, etc.)
    if (href.startsWith('#')) {
      if (e) e.preventDefault();
      const anchor = href.slice(1);
      window.history.pushState({}, '', '/');
      setRoute({ type: 'home', path: '/' });
      setTimeout(() => {
        if (anchor === 'home' || !anchor) {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        } else {
          const el = document.getElementById(anchor);
          if (el) el.scrollIntoView({ behavior: 'smooth' });
        }
      }, 60);
    }
  }, []);

  const activeProduct = route.type === 'product' ? getProductBySlug(route.slug) : null;

  return (
    <div className="min-h-[1024px] flex flex-col" data-stitch-vh="min-h-[1024px]===min-h-screen">
      <Header currentPath={route.path} onNavigate={handleNavigate} />

      <main id="home" className="flex-1">
        {route.type === 'product' && <ProductDetailPage slug={route.slug} onNavigate={handleNavigate} />}
        {route.type === 'category' && (
          <ProductsCatalogPage categorySlug={route.slug} onNavigate={handleNavigate} />
        )}
        {route.type === 'products' && <ProductsCatalogPage onNavigate={handleNavigate} />}
        {route.type === 'about' && <AboutPage onNavigate={handleNavigate} />}
        {route.type === 'solutions' && <SolutionsPage onNavigate={handleNavigate} />}
        {route.type === 'services' && <ServicesPage onNavigate={handleNavigate} />}
        {route.type === 'resources' && <ResourcesPage onNavigate={handleNavigate} />}
        {route.type === 'contact' && <ContactPage onNavigate={handleNavigate} />}
        {route.type === 'home' && (
          <>
            <HeroCarousel onNavigate={handleNavigate} />
            <AboutSection />
            <ProductsSection onNavigate={handleNavigate} />
            <SolutionsSection />
            <WhyChooseUsSection />
            <GlobalPresenceSection />
            <NewsSection />
          </>
        )}
        {route.type !== 'contact' && (
          <ContactSection preselectedProduct={activeProduct ? activeProduct.name : ''} />
        )}
      </main>

      <Footer onNavigate={handleNavigate} />
    </div>
  );
}
