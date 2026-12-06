import React from 'react';

interface CTABandProps {
  onNavigate: (page: string) => void;
}

export const CTABand: React.FC<CTABandProps> = ({ onNavigate }) => {
  const handleWhatsApp = () => {
    window.open(
      'https://wa.me/919315926964?text=' + encodeURIComponent('Hello Mahi Madan India, I am interested in dealer / distributor opportunities.'),
      '_blank'
    );
  };

  return (
    <section className="bg-[var(--white,white)] px-6 md:px-12 lg:px-[120px] py-[64px] lg:py-[96px] w-full max-w-[1440px] mx-auto">
      <div 
        className="relative overflow-hidden rounded-[28px] lg:rounded-[32px] px-8 py-12 lg:px-[64px] lg:py-[60px] flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8 shadow-[0_24px_60px_-15px_rgba(47,10,90,0.45)]"
        style={{ backgroundImage: "linear-gradient(135deg, #12072D 0%, #2F0A5A 52%, #6D28D9 100%)" }}
      >
        <div className="absolute -right-24 -top-24 w-96 h-96 rounded-full bg-purple-400/20 blur-3xl animate-aurora pointer-events-none" />
        {/* Background Decorative Rings */}
        <div className="absolute left-[-60px] top-[-120px] w-[360px] h-[360px] pointer-events-none opacity-40">
          <div className="w-full h-full rounded-full border border-white/15 pointer-events-none" />
        </div>
        <div className="absolute right-[-100px] top-[-160px] w-[520px] h-[520px] pointer-events-none opacity-40">
          <div className="w-full h-full rounded-full border border-white/15 pointer-events-none" />
        </div>

        {/* Text */}
        <div className="relative z-10 max-w-[660px]">
          <h2 className="font-['Poppins:SemiBold'] text-[28px] lg:text-[34px] leading-[1.2] text-white tracking-[-0.17px] mb-3">
            Looking to become a dealer or distributor?
          </h2>
          <p className="font-['Inter:Regular'] text-[15px] lg:text-[17px] text-[color:var(--tint-2,#EDE9FE)] leading-[1.5]">
            Send us your details and our business team will get back to you within 1 working day.
          </p>
        </div>

        {/* Action Buttons */}
        <div className="relative z-10 flex flex-wrap gap-[14px] items-center">
          <button
            onClick={() => onNavigate('contact')}
            className="bg-white hover:bg-slate-100 text-[color:var(--navy,#1A0836)] px-6 py-3.5 rounded-[10px] font-semibold text-[15px] flex items-center gap-2 transition-all transform hover:scale-[1.02] active:scale-[0.98] shadow-sm"
          >
            <span>Become a Dealer</span>
            <svg className="w-4 h-4 text-[color:var(--green,#6D28D9)]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <line x1="5" y1="12" x2="19" y2="12"></line>
              <polyline points="12 5 19 12 12 19"></polyline>
            </svg>
          </button>
          <button
            onClick={handleWhatsApp}
            className="border-[1.5px] border-white/60 hover:border-white text-white px-6 py-3.5 rounded-[10px] font-medium text-[15px] flex items-center gap-2 transition-colors hover:bg-white/10"
          >
            <svg className="w-[18px] h-[18px] text-[#25D366] shrink-0" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12.031 2C6.489 2 2 6.489 2 12.031c0 1.894.525 3.665 1.434 5.182L2.04 22l4.946-1.298a9.978 9.978 0 005.045 1.36C17.573 22.062 22.062 17.573 22.062 12.031 22.062 6.489 17.573 2 12.031 2zm5.825 14.129c-.245.691-1.433 1.32-1.993 1.404-.517.077-1.196.109-1.933-.125-.448-.142-1.023-.332-1.755-.648-3.084-1.331-5.098-4.439-5.252-4.644-.154-.205-1.254-1.668-1.254-3.182 0-1.514.793-2.257 1.074-2.564.281-.307.614-.384.819-.384.205 0 .41.002.589.011.189.009.442-.072.691.528.256.615.87 2.124.947 2.278.077.154.128.333.026.538-.102.205-.154.333-.307.512-.154.179-.323.4-.461.538-.154.154-.314.32-.135.627.179.307.796 1.314 1.71 2.128 1.175 1.047 2.164 1.371 2.471 1.525.307.154.486.128.665-.077.179-.205.768-.896.973-1.203.205-.307.41-.256.691-.154.281.102 1.792.845 2.099.998.307.154.512.23.589.358.077.128.077.742-.168 1.433z"/>
            </svg>
            <span>Chat on WhatsApp</span>
          </button>
        </div>
      </div>
    </section>
  );
};
