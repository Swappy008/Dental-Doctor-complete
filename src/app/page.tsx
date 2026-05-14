'use client';
import '../lib/i18n';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import Appointment from '../components/Appointment';
import Services from '../components/Services';
import WhyUs from '../components/WhyUs';
import Gallery from '../components/Gallery';
import Testimonials from '../components/Testimonials';
import SymptomChecker from '../components/SymptomChecker';
import DentalTips from '../components/DentalTips';
import SmileQuiz from '../components/SmileQuiz';
import FAQ from '../components/FAQ';
import Contact from '../components/Contact';
import Footer from '../components/Footer';
import FloatingWhatsApp from '../components/FloatingWhatsApp';

export default function Home() {
  return (
    <main>
      <Navbar />
      {/* Hero is full-screen, navbar is fixed on top of it */}
      <Hero />
      <Appointment />
      <Services />
      <WhyUs />
      <Gallery />
      <Testimonials />
      <SymptomChecker />
      <DentalTips />
      <SmileQuiz />
      <FAQ />
      <Contact />
      <Footer />
      <FloatingWhatsApp />
    </main>
  );
}
