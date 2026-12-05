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

export default function App() {
  return (
    <div className="min-h-[1024px] flex flex-col" data-stitch-vh="min-h-[1024px]===min-h-screen">
      <Header />
      <main id="home" className="flex-1">
        <HeroCarousel />
        <AboutSection />
        <ProductsSection />
        <SolutionsSection />
        <WhyChooseUsSection />
        <GlobalPresenceSection />
        <NewsSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
