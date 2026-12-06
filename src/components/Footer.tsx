import React from 'react';

interface FooterProps {
  onNavigate: (page: string) => void;
  onOpenLegal: (modal: 'privacy' | 'terms') => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate, onOpenLegal }) => {
  return (
    <footer className="bg-[var(--navy,#1A0836)] text-white pt-[64px] lg:pt-[80px] pb-[36px] px-6 md:px-12 lg:px-[120px] w-full border-t border-slate-800">
      <div className="max-w-[1440px] mx-auto">
        {/* Top Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 lg:gap-12 pb-12 border-b border-white/10">
          {/* Company Details */}
          <div className="lg:col-span-2 flex flex-col gap-3">
            <h3 className="font-['Poppins:SemiBold'] text-[24px] lg:text-[26px] text-white">
              Mahi Madan India
            </h3>
            <p className="font-['Inter:Medium'] text-[15px] text-[color:var(--tint-2,#EDE9FE)]">
              Mahi Madan India Private Limited
            </p>
            <p className="font-['Inter:Regular'] text-[14px] text-white/70 max-w-[360px] leading-relaxed">
              Importing global brands. Building sustainable businesses.
            </p>
            <div className="mt-2 text-[13px] text-white/60 space-y-1">
              <p><strong className="text-white/80 font-medium">CIN:</strong> U92140PB2019PTC049866</p>
              <p><strong className="text-white/80 font-medium">Registered Office:</strong> ST 6, Juzar Nagar, Ludhiana - 141003, Punjab, India</p>
              <p><strong className="text-white/80 font-medium">Director:</strong> Harneet Singh Madan</p>
            </div>
          </div>

          {/* Navigation Links */}
          <div className="flex flex-col gap-3">
            <h4 className="font-['Poppins:Medium'] text-[15px] text-white mb-1">
              Navigation
            </h4>
            {['home', 'about', 'businesses', 'group', 'why-us', 'contact'].map(id => (
              <button
                key={id}
                onClick={() => onNavigate(id)}
                className="text-left font-['Inter:Regular'] text-[14px] text-[color:var(--tint-2,#EDE9FE)] hover:text-white transition-colors capitalize"
              >
                {id === 'why-us' ? 'Why Us' : id}
              </button>
            ))}
          </div>

          {/* Businesses Links */}
          <div className="flex flex-col gap-3">
            <h4 className="font-['Poppins:Medium'] text-[15px] text-white mb-1">
              Businesses
            </h4>
            <button
              onClick={() => onNavigate('xtrakick')}
              className="text-left font-['Inter:Regular'] text-[14px] text-[color:var(--tint-2,#EDE9FE)] hover:text-white transition-colors"
            >
              Xtrakick Energy Drink
            </button>
            <button
              onClick={() => onNavigate('businesses')}
              className="text-left font-['Inter:Regular'] text-[14px] text-[color:var(--tint-2,#EDE9FE)] hover:text-white transition-colors"
            >
              E-Waste Recycling (Proposed)
            </button>
            <button
              onClick={() => onNavigate('group')}
              className="text-left font-['Inter:Regular'] text-[14px] text-[color:var(--tint-2,#EDE9FE)] hover:text-white transition-colors"
            >
              Group Businesses
            </button>
          </div>

          {/* Legal Links */}
          <div className="flex flex-col gap-3">
            <h4 className="font-['Poppins:Medium'] text-[15px] text-white mb-1">
              Legal & Support
            </h4>
            <button
              onClick={() => onOpenLegal('privacy')}
              className="text-left font-['Inter:Regular'] text-[14px] text-[color:var(--tint-2,#EDE9FE)] hover:text-white transition-colors"
            >
              Privacy Policy
            </button>
            <button
              onClick={() => onOpenLegal('terms')}
              className="text-left font-['Inter:Regular'] text-[14px] text-[color:var(--tint-2,#EDE9FE)] hover:text-white transition-colors"
            >
              Terms of Use
            </button>
            <button
              onClick={() => onNavigate('contact')}
              className="text-left font-['Inter:Regular'] text-[14px] text-[color:var(--tint-2,#EDE9FE)] hover:text-white transition-colors"
            >
              Dealer Enquiries
            </button>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-[13px] text-white/50">
          <p>© {new Date().getFullYear()} Mahi Madan India Private Limited. All rights reserved.</p>
          <p>Formerly Mahi Madan Films Private Limited (Incorporated 2019)</p>
        </div>
      </div>
    </footer>
  );
};
