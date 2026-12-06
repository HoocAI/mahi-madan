import React, { useState } from 'react';

const RECIPIENT_EMAIL = 'info@mahimadan.com';

interface ContactPageProps {
  onNavigate: (page: string) => void;
}

export default function ContactPage({ onNavigate }: ContactPageProps) {
  const [formData, setFormData] = useState({
    fullName: '',
    companyName: '',
    mobile: '',
    email: '',
    cityState: '',
    interest: 'Xtrakick Energy Drink (Distribution)',
    message: '',
    consent: false,
    honeypot: '',
  });

  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const buildEnquiryEmailLinks = () => {
    const subject = `Business Enquiry: ${formData.interest} - ${formData.fullName.trim()}`;
    const bodyLines = [
      'Hello Mahi Madan India Private Limited,',
      '',
      'I would like to submit a business enquiry with the following details:',
      '',
      `Full Name: ${formData.fullName.trim()}`,
      `Company / Firm Name: ${formData.companyName.trim() || 'N/A'}`,
      `Mobile Number: ${formData.mobile.trim()}`,
      `Email: ${formData.email.trim() || 'N/A'}`,
      `City & State: ${formData.cityState.trim()}`,
      `Interested In: ${formData.interest}`,
      '',
      'Message:',
      formData.message.trim() || 'N/A',
      '',
      'Submitted via Mahi Madan India Corporate Website',
    ];
    const body = bodyLines.join('\n');
    const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(RECIPIENT_EMAIL)}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    const mailtoUrl = `mailto:${RECIPIENT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    return { gmailUrl, mailtoUrl };
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    // Spam honeypot
    if (formData.honeypot) return;

    if (!formData.fullName.trim()) {
      setError('Please enter your full name.');
      return;
    }
    if (!formData.mobile.trim() || formData.mobile.replace(/\D/g, '').length < 10) {
      setError('Please enter a valid 10-digit mobile number.');
      return;
    }
    if (!formData.cityState.trim()) {
      setError('Please enter your city and state.');
      return;
    }
    if (!formData.consent) {
      setError('Please check the consent box to proceed.');
      return;
    }

    const { gmailUrl } = buildEnquiryEmailLinks();
    window.open(gmailUrl, '_blank', 'noopener,noreferrer');
    setSubmitted(true);
  };

  const handleWhatsApp = () => {
    window.open(
      'https://wa.me/919315926964?text=' + encodeURIComponent('Hello Mahi Madan India, I am interested in dealer / distributor opportunities.'),
      '_blank'
    );
  };

  return (
    <div className="bg-[var(--white,white)] flex flex-col items-center w-full">
      {/* Page banner */}
      <div className="bg-[var(--navy,#1A0836)] flex flex-col justify-center px-6 md:px-12 lg:px-[120px] py-14 lg:h-[280px] w-full text-white">
        <div className="max-w-[1440px] mx-auto w-full">
          <p className="font-['Inter:Medium'] text-[13px] text-[color:var(--green-light,#C084FC)] tracking-[1.5px] uppercase mb-2">
            DIRECT COMMUNICATION
          </p>
          <h1 className="font-['Poppins:SemiBold'] text-[36px] lg:text-[48px] tracking-[-0.48px] mb-3">
            Contact & Enquiries
          </h1>
          <p className="font-['Inter:Regular'] text-[16px] lg:text-[18px] text-white/80 max-w-[620px]">
            Dealers, distributors, partners and institutional enquiries. Connect directly with our Ludhiana office.
          </p>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-[1440px] w-full px-6 md:px-12 lg:px-[120px] py-[64px] lg:py-[96px]">
        <div className="flex flex-col lg:flex-row gap-12 items-start">
          {/* Left Column: Office details, phone, WhatsApp & Map */}
          <div className="w-full lg:w-[480px] flex flex-col gap-6">
            {/* Registered Office Card */}
            <div className="bg-[var(--white,white)] border border-[var(--line,#E2D9F3)] p-6 rounded-[22px] shadow-[0px_4px_16px_rgba(26,8,54,0.06)]">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-xl bg-[var(--tint,#F5F2FA)] flex items-center justify-center text-[color:var(--green,#6D28D9)]">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                  </svg>
                </div>
                <div>
                  <h3 className="font-['Poppins:SemiBold'] text-[17px] text-[color:var(--navy,#1A0836)]">Registered Office</h3>
                  <p className="text-[12px] text-gray-500 font-['Inter:Medium']">CIN: U92140PB2019PTC049866</p>
                </div>
              </div>
              <p className="text-[15px] text-[color:var(--text,#4A4358)] leading-relaxed font-['Inter:Regular']">
                ST 6, Juzar Nagar, Ludhiana - 141003, Punjab, India
              </p>
            </div>

            {/* Importer Office Card */}
            <div className="bg-[var(--white,white)] border border-[var(--line,#E2D9F3)] p-6 rounded-[22px] shadow-[0px_4px_16px_rgba(26,8,54,0.06)]">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-xl bg-[var(--tint,#F5F2FA)] flex items-center justify-center text-[color:var(--green,#6D28D9)]">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
                <div>
                  <h3 className="font-['Poppins:SemiBold'] text-[17px] text-[color:var(--navy,#1A0836)]">Importer Office</h3>
                  <p className="text-[12px] text-gray-500 font-['Inter:Medium']">Ludhiana Facility</p>
                </div>
              </div>
              <p className="text-[15px] text-[color:var(--text,#4A4358)] leading-relaxed font-['Inter:Regular']">
                701, Aspen 4, Centra Green, Pakhowal Road, Ludhiana, Punjab
              </p>
            </div>

            {/* Phone & WhatsApp cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <a
                href="tel:+919315926964"
                className="bg-[var(--white,white)] border border-[var(--line,#E2D9F3)] p-5 rounded-[18px] hover:border-[var(--green,#6D28D9)] transition-all block group"
              >
                <p className="text-[12px] text-gray-500 font-['Inter:Medium'] mb-1">Telephone</p>
                <p className="font-['Poppins:SemiBold'] text-[16px] text-[color:var(--navy,#1A0836)] group-hover:text-[color:var(--green,#6D28D9)] transition-colors">
                  +91 93159 26964
                </p>
              </a>
              <button
                type="button"
                onClick={handleWhatsApp}
                className="bg-[#25D366]/10 border border-[#25D366]/30 hover:border-[#25D366] p-5 rounded-[18px] text-left transition-all group"
              >
                <p className="text-[12px] text-[#128C7E] font-['Inter:Medium'] mb-1">Instant Support</p>
                <p className="font-['Poppins:SemiBold'] text-[16px] text-[#075E54] flex items-center gap-1.5">
                  <span>Chat WhatsApp</span>
                  <svg className="w-4 h-4 fill-current text-[#25D366]" viewBox="0 0 24 24"><path d="M12.031 2C6.489 2 2 6.489 2 12.031c0 1.894.525 3.665 1.434 5.182L2.04 22l4.946-1.298a9.978 9.978 0 005.045 1.36C17.573 22.062 22.062 17.573 22.062 12.031 22.062 6.489 17.573 2 12.031 2zm5.825 14.129c-.245.691-1.433 1.32-1.993 1.404-.517.077-1.196.109-1.933-.125-.448-.142-1.023-.332-1.755-.648-3.084-1.331-5.098-4.439-5.252-4.644-.154-.205-1.254-1.668-1.254-3.182 0-1.514.793-2.257 1.074-2.564.281-.307.614-.384.819-.384.205 0 .41.002.589.011.189.009.442-.072.691.528.256.615.87 2.124.947 2.278.077.154.128.333.026.538-.102.205-.154.333-.307.512-.154.179-.323.4-.461.538-.154.154-.314.32-.135.627.179.307.796 1.314 1.71 2.128 1.175 1.047 2.164 1.371 2.471 1.525.307.154.486.128.665-.077.179-.205.768-.896.973-1.203.205-.307.41-.256.691-.154.281.102 1.792.845 2.099.998.307.154.512.23.589.358.077.128.077.742-.168 1.433z"/></svg>
                </p>
              </button>
            </div>

            {/* Google Maps embed */}
            <div className="rounded-[22px] overflow-hidden border border-[var(--line,#E2D9F3)] shadow-sm h-[220px]">
              <iframe
                title="Mahi Madan India Registered Office"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d109552.19658197825!2d75.7866322!3d30.900965!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x391a837462345a7d%3A0x681102348ec60610!2sLudhiana%2C%20Punjab!5e0!3m2!1sen!2sin!4v1700000000000"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>

          {/* Right Column: Enquiry Form or Success State */}
          <div className="flex-1 w-full bg-[var(--white,white)] border border-[var(--line,#E2D9F3)] p-8 md:p-10 rounded-[28px] shadow-[0px_8px_24px_rgba(26,8,54,0.08)]">
            {submitted ? (
              <div className="flex flex-col items-center justify-center py-12 text-center animate-in fade-in duration-300">
                <div className="bg-[var(--green,#6D28D9)] flex items-center justify-center rounded-full size-[72px] mb-5 shadow-lg">
                  <svg className="size-[34px] text-white" fill="none" stroke="currentColor" strokeWidth="2.8" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7"/></svg>
                </div>
                <h3 className="font-['Poppins:SemiBold'] text-[30px] text-[color:var(--navy,#1A0836)] mb-2">
                  Thank you.
                </h3>
                <p className="font-['Inter:Regular'] text-[16px] text-[color:var(--text,#4A4358)] max-w-md mb-6">
                  Gmail compose has been opened with your enquiry addressed to <strong>{RECIPIENT_EMAIL}</strong>. Please click <strong>Send</strong> in Gmail to complete your submission.
                </p>
                <div className="flex flex-wrap items-center justify-center gap-3 mb-6">
                  <a
                    href={buildEnquiryEmailLinks().gmailUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-5 py-2.5 rounded-[10px] bg-gradient-to-r from-[#5B21B6] to-[#7C3AED] text-white text-[14px] font-semibold shadow-md hover:opacity-95 transition-opacity"
                  >
                    Open Gmail Compose
                  </a>
                  <a
                    href={buildEnquiryEmailLinks().mailtoUrl}
                    className="px-5 py-2.5 rounded-[10px] border border-[var(--line,#E2D9F3)] text-[14px] font-medium text-[color:var(--navy,#1A0836)] hover:bg-purple-50 transition-colors"
                  >
                    Use Default Mail App
                  </a>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setFormData({
                      fullName: '',
                      companyName: '',
                      mobile: '',
                      email: '',
                      cityState: '',
                      interest: 'Xtrakick Energy Drink (Distribution)',
                      message: '',
                      consent: false,
                      honeypot: '',
                    });
                  }}
                  className="text-[13px] font-medium text-[color:var(--muted,#7B728E)] hover:text-[color:var(--navy,#1A0836)] underline underline-offset-4 transition-colors"
                >
                  Send another enquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                <div className="mb-2">
                  <h2 className="font-['Poppins:SemiBold'] text-[28px] text-[color:var(--navy,#1A0836)] tracking-[-0.112px]">
                    Send an enquiry
                  </h2>
                  <p className="font-['Inter:Regular'] text-[15px] text-[color:var(--text,#4A4358)] mt-1">
                    Dealer, distributor, partner or investor. We will get back to you.
                  </p>
                </div>

                {error && (
                  <div className="bg-red-50 text-red-600 text-sm px-4 py-3 rounded-lg border border-red-200">
                    {error}
                  </div>
                )}

                {/* Honeypot field (hidden) */}
                <input
                  type="text"
                  name="honeypot"
                  value={formData.honeypot}
                  onChange={(e) => setFormData({ ...formData, honeypot: e.target.value })}
                  className="hidden"
                  tabIndex={-1}
                  autoComplete="off"
                />

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[13px] font-medium text-[color:var(--navy,#1A0836)] font-['Inter:Medium'] mb-1.5">
                      Full name *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Your full name"
                      value={formData.fullName}
                      onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                      className="w-full h-[50px] px-4 rounded-[10px] border border-[var(--line,#E2D9F3)] text-[15px] focus:outline-none focus:border-[var(--green,#6D28D9)] focus:ring-1 focus:ring-[var(--green,#6D28D9)]"
                    />
                  </div>
                  <div>
                    <label className="block text-[13px] font-medium text-[color:var(--navy,#1A0836)] font-['Inter:Medium'] mb-1.5">
                      Company / firm name
                    </label>
                    <input
                      type="text"
                      placeholder="Optional"
                      value={formData.companyName}
                      onChange={(e) => setFormData({ ...formData, companyName: e.target.value })}
                      className="w-full h-[50px] px-4 rounded-[10px] border border-[var(--line,#E2D9F3)] text-[15px] focus:outline-none focus:border-[var(--green,#6D28D9)] focus:ring-1 focus:ring-[var(--green,#6D28D9)]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[13px] font-medium text-[color:var(--navy,#1A0836)] font-['Inter:Medium'] mb-1.5">
                      Mobile number *
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder="10 digit mobile number"
                      value={formData.mobile}
                      onChange={(e) => setFormData({ ...formData, mobile: e.target.value })}
                      className="w-full h-[50px] px-4 rounded-[10px] border border-[var(--line,#E2D9F3)] text-[15px] focus:outline-none focus:border-[var(--green,#6D28D9)] focus:ring-1 focus:ring-[var(--green,#6D28D9)]"
                    />
                  </div>
                  <div>
                    <label className="block text-[13px] font-medium text-[color:var(--navy,#1A0836)] font-['Inter:Medium'] mb-1.5">
                      Email
                    </label>
                    <input
                      type="email"
                      placeholder="Optional"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full h-[50px] px-4 rounded-[10px] border border-[var(--line,#E2D9F3)] text-[15px] focus:outline-none focus:border-[var(--green,#6D28D9)] focus:ring-1 focus:ring-[var(--green,#6D28D9)]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[13px] font-medium text-[color:var(--navy,#1A0836)] font-['Inter:Medium'] mb-1.5">
                      City and state *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Ludhiana, Punjab"
                      value={formData.cityState}
                      onChange={(e) => setFormData({ ...formData, cityState: e.target.value })}
                      className="w-full h-[50px] px-4 rounded-[10px] border border-[var(--line,#E2D9F3)] text-[15px] focus:outline-none focus:border-[var(--green,#6D28D9)] focus:ring-1 focus:ring-[var(--green,#6D28D9)]"
                    />
                  </div>
                  <div>
                    <label className="block text-[13px] font-medium text-[color:var(--navy,#1A0836)] font-['Inter:Medium'] mb-1.5">
                      I am interested in *
                    </label>
                    <div className="relative">
                      <select
                        value={formData.interest}
                        onChange={(e) => setFormData({ ...formData, interest: e.target.value })}
                        className="w-full h-[50px] px-4 pr-10 appearance-none bg-white rounded-[10px] border border-[var(--line,#E2D9F3)] text-[15px] text-[color:var(--navy,#1A0836)] focus:outline-none focus:border-[var(--green,#6D28D9)] focus:ring-1 focus:ring-[var(--green,#6D28D9)] cursor-pointer"
                      >
                        <option value="Xtrakick Energy Drink (Distribution)">Xtrakick Energy Drink (Distribution)</option>
                        <option value="E-Waste Recycling (Facility Partnership)">E-Waste Recycling (Facility Partnership)</option>
                        <option value="Import / Export Supply">Import / Export Supply</option>
                        <option value="Other Group Inquiries">Other Group Inquiries</option>
                      </select>
                      <div className="absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none">
                        <svg className="w-5 h-5 text-gray-500" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7"/></svg>
                      </div>
                    </div>
                  </div>
                </div>

                <div>
                  <label className="block text-[13px] font-medium text-[color:var(--navy,#1A0836)] font-['Inter:Medium'] mb-1.5">
                    Message
                  </label>
                  <textarea
                    rows={3}
                    maxLength={500}
                    placeholder="Tell us what you need (max 500 characters)"
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full p-4 rounded-[10px] border border-[var(--line,#E2D9F3)] text-[15px] focus:outline-none focus:border-[var(--green,#6D28D9)] focus:ring-1 focus:ring-[var(--green,#6D28D9)] resize-none"
                  />
                </div>

                <div className="flex items-center gap-3 pt-1">
                  <input
                    type="checkbox"
                    id="consent"
                    checked={formData.consent}
                    onChange={(e) => setFormData({ ...formData, consent: e.target.checked })}
                    className="w-5 h-5 rounded border-[var(--line,#E2D9F3)] text-[color:var(--green,#6D28D9)] focus:ring-[var(--green,#6D28D9)] cursor-pointer"
                  />
                  <label htmlFor="consent" className="text-[14px] text-[color:var(--text,#4A4358)] font-['Inter:Regular'] cursor-pointer select-none">
                    I agree to be contacted by Mahi Madan India regarding this enquiry
                  </label>
                </div>

                <button
                  type="submit"
                  className="mt-2 w-full bg-[var(--green,#6D28D9)] hover:bg-[#5B21B6] text-white py-4 rounded-[10px] font-semibold text-[16px] transition-all transform hover:scale-[1.01] active:scale-[0.99] shadow-md flex items-center justify-center gap-2"
                >
                  <span>Send Enquiry</span>
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                  </svg>
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
