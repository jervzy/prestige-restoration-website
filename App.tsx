
import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import Transformations from './components/Transformations';
import Testimonials from './components/Testimonials';
import Footer from './components/Footer';
import QuoteModal from './components/QuoteModal';

const App: React.FC = () => {
  const [isQuoteModalOpen, setIsQuoteModalOpen] = useState(false);

  const openQuote = () => setIsQuoteModalOpen(true);
  const closeQuote = () => setIsQuoteModalOpen(false);

  return (
    <div className="min-h-screen bg-[#111111] selection:bg-[#0e2f1b] selection:text-white font-sans overflow-x-hidden">
      <Navbar onOpenQuote={openQuote} />
      <main>
        <Hero onOpenQuote={openQuote} />
        <About />
        <Services />
        <Transformations />
        <Testimonials />
      </main>
      <Footer onOpenQuote={openQuote} />
      <QuoteModal isOpen={isQuoteModalOpen} onClose={closeQuote} />
    </div>
  );
};

export default App;
