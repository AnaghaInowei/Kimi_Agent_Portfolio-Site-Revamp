import Navigation from './components/Navigation';
import WhatsAppButton from './components/WhatsAppButton';
import Footer from './components/Footer';
import Hero from './sections/Hero';
import SocialProof from './sections/SocialProof';
import SelectedWork from './sections/SelectedWork';
import HowIWork from './sections/HowIWork';
import Services from './sections/Services';
import Contact from './sections/Contact';

export default function App() {
  return (
    <div className="bg-[#0A0A0B] min-h-screen">
      <Navigation />
      <main>
        <Hero />
        <SocialProof />
        <SelectedWork />
        <HowIWork />
        <Services />
        <Contact />
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  );
}
