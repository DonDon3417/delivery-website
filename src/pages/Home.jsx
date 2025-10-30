import { HeroSection } from '../components/home/HeroSection';
import { WhyChooseUs } from '../components/home/WhyChooseUs';
import { HowItWorks } from '../components/home/HowItWorks';
import { PricingSection } from '../components/home/PricingSection';
import { TrackingSection } from '../components/home/TrackingSection';
import { DriverSection } from '../components/home/DriverSection';
import { ForSellers } from '../components/home/ForSellers';
import { ImpressiveNumbers } from '../components/home/ImpressiveNumbers';
import { TestimonialsSection } from '../components/home/TestimonialsSection';
import { FAQSection } from '../components/home/FAQSection';
import { useEffect } from 'react';

export default function Home() {
  // Scroll to top when component mounts
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="overflow-hidden">
      {/* Hero Section with CTA and Price Calculator */}
      <HeroSection />
      
      {/* Why Choose Us Section */}
      <WhyChooseUs />
      
      {/* How It Works Section */}
      <HowItWorks />
      
      {/* Pricing Plans Section */}
      <PricingSection />
      
      {/* Order Tracking Section */}
      <TrackingSection />
      
      {/* Driver Partner Section */}
      <DriverSection />
      
      {/* For Sellers Section */}
      <ForSellers />
      
      {/* Impressive Numbers Section */}
      <ImpressiveNumbers />
      
      {/* Testimonials Section */}
      <TestimonialsSection />
      
      {/* FAQ Section */}
      <FAQSection />
    </div>
  );
}
