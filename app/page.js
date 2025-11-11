import Navigation from '../components/Navigation';
import Hero from '../components/Hero';
import FeatureGrid from '../components/FeatureGrid';
import AutomationShowcase from '../components/AutomationShowcase';
import Workflow from '../components/Workflow';
import Testimonials from '../components/Testimonials';
import Highlights from '../components/Highlights';
import Pricing from '../components/Pricing';
import FAQ from '../components/FAQ';
import ContactForm from '../components/ContactForm';
import Footer from '../components/Footer';

export default function HomePage() {
  return (
    <>
      <Navigation />
      <main>
        <Hero />
        <Highlights />
        <FeatureGrid />
        <AutomationShowcase />
        <Workflow />
        <Testimonials />
        <Pricing />
        <FAQ />
        <ContactForm />
      </main>
      <Footer />
    </>
  );
}
