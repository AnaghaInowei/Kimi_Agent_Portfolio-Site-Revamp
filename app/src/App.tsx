import Navigation from './components/Navigation';
import WhatsAppButton from './components/WhatsAppButton';
import Footer from './components/Footer';
import Hero from './sections/Hero';
import SocialProof from './sections/SocialProof';
import SelectedWork from './sections/SelectedWork';
import HowIWork from './sections/HowIWork';
import Services from './sections/Services';
import Contact from './sections/Contact';
import CaseStudy from './pages/CaseStudy';
import { BrowserRouter, Route, Routes } from 'react-router';

function HomePage() {
  return (
    <>
      <Hero />
      <SocialProof />
      <SelectedWork />
      <HowIWork />
      <Services />
      <Contact />
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <div className="bg-[#0A0A0B] min-h-screen">
        <Routes>
          <Route
            path="/"
            element={
              <>
                <Navigation />
                <main>
                  <HomePage />
                </main>
                <Footer />
                <WhatsAppButton />
              </>
            }
          />
          <Route path="/case-study/:slug" element={<CaseStudy />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}


// export default function App() {
//   return (
//     <div className="bg-[#0A0A0B] min-h-screen">
//       <Navigation />
//       <main>
//         <Hero />
//         <SocialProof />
//         <SelectedWork />
//         <HowIWork />
//         <Services />
//         <Contact />
//       </main>
//       <Footer />
//       <WhatsAppButton />
//     </div>
//   );
// }

