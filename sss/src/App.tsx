import Header from './components/Header';
import Hero from './components/Hero';
import Expertise from './components/Expertise';
import About from './components/About';
import Process from './components/Process';
import CTA from './components/CTA';
import Contact from './components/Contact';
import Footer from './components/Footer';
import { useReveal } from './hooks/useReveal';

function App() {
  useReveal();

  return (
    <div className="relative min-h-screen bg-white text-ink-900 antialiased">
      <Header />
      <main>
        <Hero />
        <Expertise />
        <About />
        <Process />
        <CTA />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;
