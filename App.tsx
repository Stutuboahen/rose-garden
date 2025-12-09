import React, { useEffect } from 'react';
import { HashRouter as Router, Routes, Route, useLocation, Link } from 'react-router-dom';
import { Home as HomeIcon } from 'lucide-react';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import LuxuryListings from './pages/LuxuryListings';
import Rentals from './pages/Rentals';
import Airbnb from './pages/Airbnb';
import About from './pages/About';
import Contact from './pages/Contact';

// Scroll to top helper
const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

// Floating Back to Home Button Component
const BackToHomeButton = () => {
  const { pathname } = useLocation();
  
  // Only show button on pages other than home
  if (pathname === '/') return null;

  return (
    <Link 
      to="/" 
      className="fixed bottom-8 right-8 z-40 flex items-center justify-center bg-rose-primary text-white p-4 rounded-full shadow-xl hover:bg-rose-hover hover:scale-105 transition-all duration-300 group focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-rose-primary"
      aria-label="Back to Home"
      title="Back to Home"
    >
      <HomeIcon size={24} />
      <span className="max-w-0 overflow-hidden group-hover:max-w-[120px] transition-all duration-300 ease-in-out whitespace-nowrap text-sm font-semibold opacity-0 group-hover:opacity-100 group-hover:ml-2">
        Back to Home
      </span>
    </Link>
  );
};

const App: React.FC = () => {
  return (
    <Router>
      <ScrollToTop />
      <div className="min-h-screen flex flex-col font-sans relative">
        <Header />
        <main className="flex-grow flex flex-col">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/luxury-listings" element={<LuxuryListings />} />
            <Route path="/rentals" element={<Rentals />} />
            <Route path="/airbnb" element={<Airbnb />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </main>
        <Footer />
        <BackToHomeButton />
      </div>
    </Router>
  );
};

export default App;