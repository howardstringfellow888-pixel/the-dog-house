import { useState, useEffect } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar.jsx';
import Footer from './components/Footer.jsx';
import Home from './pages/Home.jsx';
import Breeds from './pages/Breeds.jsx';
import BreedDetail from './pages/BreedDetail.jsx';
import Care from './pages/Care.jsx';
import Gallery from './pages/Gallery.jsx';
import About from './pages/About.jsx';
import NotFound from './pages/NotFound.jsx';
import PhotoCredits from './pages/PhotoCredits.jsx';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname]);
  return null;
}

export default function App() {
  return (
    <div className="flex min-h-screen flex-col">
      <ScrollToTop />
      <Navbar />
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/breeds" element={<Breeds />} />
          <Route path="/breeds/:slug" element={<BreedDetail />} />
          <Route path="/care" element={<Care />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/about" element={<About />} />
          <Route path="/photo-credits" element={<PhotoCredits />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}
