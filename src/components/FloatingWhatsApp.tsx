import React from 'react';

export const FloatingWhatsApp: React.FC = () => {
  const handleClick = () => {
    window.open(
      'https://wa.me/919315926964?text=' + encodeURIComponent('Hello Mahi Madan India, I am interested in Xtrakick distribution'),
      '_blank'
    );
  };

  return (
    <button
      onClick={handleClick}
      className="fixed bottom-6 right-6 z-50 bg-[#25D366] hover:bg-[#20ba59] text-white p-4 rounded-full shadow-2xl transition-all duration-300 transform hover:scale-110 active:scale-95 flex items-center justify-center group focus:outline-none focus:ring-4 focus:ring-emerald-300"
      aria-label="Chat with Mahi Madan India on WhatsApp"
    >
      <svg className="w-7 h-7 fill-current" viewBox="0 0 24 24">
        <path d="M12.031 2C6.489 2 2 6.489 2 12.031c0 1.894.525 3.665 1.434 5.182L2.04 22l4.946-1.298a9.978 9.978 0 005.045 1.36C17.573 22.062 22.062 17.573 22.062 12.031 22.062 6.489 17.573 2 12.031 2zm5.825 14.129c-.245.691-1.433 1.32-1.993 1.404-.517.077-1.196.109-1.933-.125-.448-.142-1.023-.332-1.755-.648-3.084-1.331-5.098-4.439-5.252-4.644-.154-.205-1.254-1.668-1.254-3.182 0-1.514.793-2.257 1.074-2.564.281-.307.614-.384.819-.384.205 0 .41.002.589.011.189.009.442-.072.691.528.256.615.87 2.124.947 2.278.077.154.128.333.026.538-.102.205-.154.333-.307.512-.154.179-.323.4-.461.538-.154.154-.314.32-.135.627.179.307.796 1.314 1.71 2.128 1.175 1.047 2.164 1.371 2.471 1.525.307.154.486.128.665-.077.179-.205.768-.896.973-1.203.205-.307.41-.256.691-.154.281.102 1.792.845 2.099.998.307.154.512.23.589.358.077.128.077.742-.168 1.433z"/>
      </svg>
      <span className="max-w-0 overflow-hidden whitespace-nowrap group-hover:max-w-xs transition-all duration-300 ease-in-out font-medium text-sm pl-0 group-hover:pl-2">
        WhatsApp Us
      </span>
    </button>
  );
};
