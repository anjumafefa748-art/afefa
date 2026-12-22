import {useState} from 'react';
import {AboutSection} from './components/AboutSection';
import {AppointmentModal} from './components/AppointmentModal';
import {CollectionSection} from './components/CollectionSection';
import {ContactSection} from './components/ContactSection';
import {FeaturedEditorial} from './components/FeaturedEditorial';
import {Footer} from './components/Footer';
import {GallerySection} from './components/GallerySection';
import {HeroSection} from './components/HeroSection';
import {Navbar} from './components/Navbar';
import {ProductDetailModal} from './components/ProductDetailModal';
import {TestimonialsSection} from './components/TestimonialsSection';
import {
  PRODUCTS,
  type BridalCategory,
  type BridalProduct,
} from './data/boutique';

export default function App() {
  const [selectedCategory, setSelectedCategory] =
    useState<BridalCategory>('All');
  const [onlyNewArrivals, setOnlyNewArrivals] = useState(false);
  const [activeProduct, setActiveProduct] = useState<BridalProduct | null>(
    null
  );
  const [appointmentOpen, setAppointmentOpen] = useState(false);
  const [appointmentGown, setAppointmentGown] = useState('');

  const handleExploreCollection = () => {
    document
      .querySelector('#collection')
      ?.scrollIntoView({behavior: 'smooth', block: 'start'});
  };

  const handleOpenAppointment = (gownName = '') => {
    setAppointmentGown(gownName);
    setAppointmentOpen(true);
  };

  const handleNavigateNewArrivals = () => {
    setSelectedCategory('All');
    setOnlyNewArrivals(true);
  };

  return (
    <div className="min-h-screen bg-[#FAF7F2] text-[#1F1A17]">
      <Navbar
        onBookAppointment={() => handleOpenAppointment('')}
        onNavigateNewArrivals={handleNavigateNewArrivals}
      />

      <main>
        <HeroSection
          onExploreCollection={handleExploreCollection}
          onBookAppointment={() => handleOpenAppointment('')}
        />

        <CollectionSection
          products={PRODUCTS}
          selectedCategory={selectedCategory}
          onlyNewArrivals={onlyNewArrivals}
          onSelectCategory={setSelectedCategory}
          onToggleNewArrivals={setOnlyNewArrivals}
          onViewDetails={setActiveProduct}
        />

        <FeaturedEditorial
          products={PRODUCTS}
          onViewProduct={setActiveProduct}
          onBookAppointment={() => handleOpenAppointment('')}
        />

        <AboutSection onBookAppointment={() => handleOpenAppointment('')} />

        <GallerySection />

        <TestimonialsSection />

        <ContactSection />
      </main>

      <Footer />

      <ProductDetailModal
        product={activeProduct}
        onClose={() => setActiveProduct(null)}
        onBookFitting={(gownName) => handleOpenAppointment(gownName)}
      />

      <AppointmentModal
        open={appointmentOpen}
        initialGown={appointmentGown}
        onClose={() => setAppointmentOpen(false)}
      />
    </div>
  );
}
