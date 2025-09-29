import Header from './homepage/Header';
import HeroSection from './homepage/HeroSection';
import AboutSection from './homepage/AboutSection';
import ServicesSection from './homepage/ServicesSection';
import TeamSection from './homepage/TeamSection';
import TestimonialsSection from './homepage/TestimonialsSection';
import InsightsSection from './homepage/InsightsSection';
import CTASection from './homepage/CTASection';
import Footer from './homepage/Footer';

function Homepage() {
  return (
    <div className="min-h-screen bg-white">
      <Header cartCount={2} />
      <HeroSection />
      <AboutSection />
      <ServicesSection />
      <TeamSection />
      <TestimonialsSection />
      <InsightsSection />
      <CTASection />
      <Footer />
    </div>
  );
}

export default Homepage;