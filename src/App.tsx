import { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { CTABand } from './components/CTABand';
import { Footer } from './components/Footer';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { LegalModals } from './components/LegalModals';

import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import BusinessesPage from './pages/BusinessesPage';
import XtrakickPage from './pages/XtrakickPage';
import GroupPage from './pages/GroupPage';
import WhyUsPage from './pages/WhyUsPage';
import ContactPage from './pages/ContactPage';

export type PageId = 'home' | 'about' | 'businesses' | 'xtrakick' | 'group' | 'why-us' | 'contact';

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageId>('home');
  const [legalModal, setLegalModal] = useState<'privacy' | 'terms' | null>(null);

  // Sync with URL hash
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.replace('#', '').toLowerCase();
      const validPages: PageId[] = ['home', 'about', 'businesses', 'xtrakick', 'group', 'why-us', 'contact'];
      if (validPages.includes(hash as PageId)) {
        setCurrentPage(hash as PageId);
      }
    };

    if (window.location.hash) {
      handleHashChange();
    }

    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const handleNavigate = (page: string) => {
    const targetPage = page.toLowerCase() as PageId;
    setCurrentPage(targetPage);
    window.location.hash = targetPage;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-slate-800 antialiased selection:bg-[#6D28D9] selection:text-white">
      {/* Shared Sticky Header */}
      <Header currentPage={currentPage} onNavigate={handleNavigate} />

      {/* Main Page View */}
      <main key={currentPage} className="flex-1 w-full flex flex-col items-center animate-page-enter">
        {currentPage === 'home' && <HomePage onNavigate={handleNavigate} />}
        {currentPage === 'about' && <AboutPage onNavigate={handleNavigate} />}
        {currentPage === 'businesses' && <BusinessesPage onNavigate={handleNavigate} />}
        {currentPage === 'xtrakick' && <XtrakickPage onNavigate={handleNavigate} />}
        {currentPage === 'group' && <GroupPage onNavigate={handleNavigate} />}
        {currentPage === 'why-us' && <WhyUsPage onNavigate={handleNavigate} />}
        {currentPage === 'contact' && <ContactPage onNavigate={handleNavigate} />}
      </main>

      {/* CTA Band (shown on all pages except Contact) */}
      {currentPage !== 'contact' && <CTABand onNavigate={handleNavigate} />}

      {/* Shared Footer */}
      <Footer onNavigate={handleNavigate} onOpenLegal={(modal) => setLegalModal(modal)} />

      {/* Persistent Floating WhatsApp Action Button */}
      <FloatingWhatsApp />

      {/* Privacy Policy & Terms Modals */}
      <LegalModals modal={legalModal} onClose={() => setLegalModal(null)} />
    </div>
  );
}
