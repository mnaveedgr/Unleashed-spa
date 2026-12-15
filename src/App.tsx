import { useState, useCallback } from 'react';
import { MotionConfig } from 'motion/react';
import { GroomingService, ServiceCategory } from './data/spaContent';
import { Navbar } from './components/Navbar';
import { HeroSlider } from './components/HeroSlider';
import { ServicesSection } from './components/ServicesSection';
import { GallerySlider } from './components/GallerySlider';
import { AboutSection } from './components/AboutSection';
import { ReviewsSlider } from './components/ReviewsSlider';
import { ContactBookingSection } from './components/ContactBookingSection';
import { Footer } from './components/Footer';

export default function App() {
  const [activeCategory, setActiveCategory] = useState<ServiceCategory>('all');
  const [selectedServiceName, setSelectedServiceName] = useState<string>(
    'Full Grooming Package',
  );

  const scrollToSection = useCallback((id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const handleBookClick = useCallback(() => {
    scrollToSection('contact');
  }, [scrollToSection]);

  const handleExploreCategory = useCallback(
    (category: ServiceCategory) => {
      setActiveCategory(category);
      scrollToSection('services');
    },
    [scrollToSection],
  );

  const handleSelectServiceForBooking = useCallback(
    (service: GroomingService) => {
      setSelectedServiceName(service.title);
      scrollToSection('contact');
    },
    [scrollToSection],
  );

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-[#FAF9F7] text-[#181D1C]">
        <Navbar onBookClick={handleBookClick} />

        <main className="flex-1">
          <HeroSlider
            onBookClick={handleBookClick}
            onExploreCategory={handleExploreCategory}
          />

          <ServicesSection
            activeCategory={activeCategory}
            onCategoryChange={setActiveCategory}
            onSelectServiceForBooking={handleSelectServiceForBooking}
          />

          <GallerySlider />

          <AboutSection onBookClick={handleBookClick} />

          <ReviewsSlider />

          <ContactBookingSection selectedServiceName={selectedServiceName} />
        </main>

        <Footer />
      </div>
    </MotionConfig>
  );
}
