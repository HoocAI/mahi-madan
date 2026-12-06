import React, { useState } from 'react';

interface HeaderProps {
  currentPage: string;
  onNavigate: (page: string) => void;
}

export const Header: React.FC<HeaderProps> = ({ currentPage, onNavigate }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'businesses', label: 'Businesses' },
    { id: 'group', label: 'Group' },
    { id: 'why-us', label: 'Why Us' },
    { id: 'contact', label: 'Contact' },
  ];

  return (
    <header className="sticky top-0 z-50 bg-white/85 backdrop-blur-xl border-b border-[#E2D9F3]/80 shadow-[0_4px_24px_-6px_rgba(26,8,54,0.08)] transition-all">
      <div className="max-w-[1440px] mx-auto h-[80px] flex items-center justify-between px-6 md:px-12 lg:px-[120px]">
        {/* Brand Logo */}
        <div 
          onClick={() => onNavigate('home')} 
          className="cursor-pointer select-none"
        >
          <p className="font-['Poppins:SemiBold'] text-[22px] text-[color:var(--navy,#1A0836)] tracking-[-0.066px]">
            <span>Mahi Madan </span>
            <span className="text-[color:var(--green,#6D28D9)]">India</span>
          </p>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex gap-[4px] items-center">
          {navItems.map((item) => {
            const isActive = currentPage === item.id;
            return (
              <button
                key={item.id}
                onClick={() => onNavigate(item.id)}
                className={`px-[16px] py-[9px] rounded-[100px] text-[14px] transition-all ${
                  isActive
                    ? 'bg-[var(--tint,#F5F2FA)] font-semibold text-[color:var(--green-dark,#4C1D95)]'
                    : 'font-medium text-[color:var(--navy,#1A0836)] hover:bg-slate-50'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Desktop CTA */}
        <div className="hidden lg:flex items-center">
          <button
            onClick={() => onNavigate('contact')}
            className="bg-gradient-to-r from-[#5B21B6] to-[#7C3AED] hover:from-[#4C1D95] hover:to-[#6D28D9] text-white flex gap-[10px] items-center justify-center pl-[26px] pr-[22px] py-[13px] rounded-[12px] font-semibold text-[15px] transition-all duration-300 transform hover:-translate-y-0.5 active:scale-[0.98] shadow-[0_8px_22px_-4px_rgba(109,40,217,0.45)] hover:shadow-[0_12px_28px_-4px_rgba(109,40,217,0.6)]"
          >
            <span>Dealer Enquiry</span>
            <svg className="w-[18px] h-[18px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <line x1="5" y1="12" x2="19" y2="12"></line>
              <polyline points="12 5 19 12 12 19"></polyline>
            </svg>
          </button>
        </div>

        {/* Mobile Hamburger Button */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="lg:hidden p-2 text-[color:var(--navy,#1A0836)] hover:bg-slate-100 rounded-lg transition-colors"
          aria-label="Toggle navigation menu"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            {mobileMenuOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white border-b border-[var(--line,#E2D9F3)] px-6 py-4 flex flex-col gap-2 shadow-lg animate-in slide-in-from-top duration-200">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => {
                onNavigate(item.id);
                setMobileMenuOpen(false);
              }}
              className={`text-left px-4 py-2.5 rounded-lg text-[15px] font-medium transition-colors ${
                currentPage === item.id
                  ? 'bg-[var(--tint,#F5F2FA)] text-[color:var(--green-dark,#4C1D95)] font-semibold'
                  : 'text-[color:var(--navy,#1A0836)] hover:bg-slate-50'
              }`}
            >
              {item.label}
            </button>
          ))}
          <button
            onClick={() => {
              onNavigate('contact');
              setMobileMenuOpen(false);
            }}
            className="mt-2 w-full bg-[var(--green,#6D28D9)] text-white text-center py-3 rounded-lg font-semibold text-[15px]"
          >
            Dealer Enquiry
          </button>
        </div>
      )}
    </header>
  );
};
