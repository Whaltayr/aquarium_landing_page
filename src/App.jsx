import { useRef } from 'react';
import About from './components/About';
import Footer from './components/Footer';
import Gallery from './components/Gallery';
import Hero from './components/Hero';
import Navbar from './components/Navbar';
import Services from './components/Services';
import WhatsAppButton from './components/WhatsAppButton';
import { useReveal } from './hooks/useReveal';

export default function App() {
  const root = useRef(null);
  useReveal(root);

  return (
    <div ref={root}>
      <a
        href="#conteudo"
        className="sr-only z-[60] rounded-md bg-teal px-4 py-2 font-semibold text-navy focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        Saltar para o conteúdo
      </a>
      <Navbar />
      <main id="conteudo">
        <Hero />
        <Services />
        <Gallery />
        <About />
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  );
}
