import React, { useState } from 'react';
import { Routes, Route } from 'react-router-dom';
import Header from './components/Header/Header';
import ContactModal from './components/ContactModal/ContactModal';
import HomePage from './pages/HomePage/HomePage';
import CollectionPage from './pages/CollectionPage/CollectionPage';
import MaterialsPage from './pages/MaterialsPage/MaterialsPage';
import JournalPage from './pages/JournalPage/JournalPage';
import AboutPage from './pages/AboutPage/AboutPage';
import SupportPage from './pages/SupportPage/SupportPage';
import NotFoundPage from './pages/NotFoundPage/NotFoundPage';
import './App.css';

function App() {
  const [isContactOpen, setIsContactOpen] = useState(false);

  return (
    <div className="app-wrapper">
      <div className="app-container">
        <Header onOpenContact={() => setIsContactOpen(true)} />

        <main className="app-main">
          <Routes>
            <Route
              path="/"
              element={<HomePage onOpenContact={() => setIsContactOpen(true)} />}
            />
            <Route path="/collection" element={<CollectionPage />} />
            <Route path="/materials" element={<MaterialsPage />} />
            <Route path="/journal" element={<JournalPage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/support" element={<SupportPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </main>

        <footer className="app-footer">
          <span className="variant-badge">ВАРИАНТ 03 / 30</span>
        </footer>
      </div>

      <ContactModal
        isOpen={isContactOpen}
        onClose={() => setIsContactOpen(false)}
      />
    </div>
  );
}

export default App;