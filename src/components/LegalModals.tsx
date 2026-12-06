import React from 'react';

interface LegalModalsProps {
  modal: 'privacy' | 'terms' | null;
  onClose: () => void;
}

export const LegalModals: React.FC<LegalModalsProps> = ({ modal, onClose }) => {
  if (!modal) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[85vh] overflow-y-auto p-6 md:p-8 shadow-2xl relative animate-in fade-in zoom-in-95 duration-150">
        <button
          onClick={onClose}
          className="absolute top-5 right-5 text-gray-400 hover:text-gray-700 p-2 rounded-full hover:bg-gray-100 transition-colors"
          aria-label="Close"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        {modal === 'privacy' ? (
          <div>
            <h2 className="text-2xl font-bold font-['Poppins:SemiBold'] text-[color:var(--navy,#0b2a4a)] mb-4">
              Privacy Policy
            </h2>
            <div className="text-sm text-gray-600 space-y-4 font-['Inter:Regular'] leading-relaxed">
              <p>
                <strong>Mahi Madan India Private Limited</strong> ("we", "us", or "our"), incorporated in Ludhiana, Punjab, India (CIN: U92140PB2019PTC049866), respects your privacy and is committed to protecting your personal information.
              </p>
              <h3 className="font-semibold text-gray-900 text-base">1. Information Collection</h3>
              <p>
                When you submit an enquiry through our Dealer & Distributor Enquiry Form, we collect personal details including your full name, company name, contact mobile number, email address, city/state, and message.
              </p>
              <h3 className="font-semibold text-gray-900 text-base">2. Use of Information</h3>
              <p>
                The information you provide is solely used to respond to your commercial enquiries, verify distribution credentials, facilitate communications regarding Xtrakick distribution or e-waste recycling partnerships, and maintain corporate records.
              </p>
              <h3 className="font-semibold text-gray-900 text-base">3. Data Protection</h3>
              <p>
                We do not sell, rent, or trade your personal information with third parties. Data is stored securely and handled strictly by authorized personnel.
              </p>
              <h3 className="font-semibold text-gray-900 text-base">4. Contact</h3>
              <p>
                For questions regarding this policy, contact our registered office: ST 6, Juzar Nagar, Ludhiana - 141003, Punjab, India or email info@mahimadan.com.
              </p>
            </div>
          </div>
        ) : (
          <div>
            <h2 className="text-2xl font-bold font-['Poppins:SemiBold'] text-[color:var(--navy,#0b2a4a)] mb-4">
              Terms of Use
            </h2>
            <div className="text-sm text-gray-600 space-y-4 font-['Inter:Regular'] leading-relaxed">
              <p>
                Welcome to the corporate website of <strong>Mahi Madan India Private Limited</strong>. By browsing or submitting enquiries through this site, you agree to comply with the following terms.
              </p>
              <h3 className="font-semibold text-gray-900 text-base">1. Corporate Information</h3>
              <p>
                This website serves as an informational corporate presence for dealers, distributors, business partners, and financial institutions. All facts regarding company registration, Xtrakick European imports, and proposed e-waste facilities are subject to standard verified corporate documentation.
              </p>
              <h3 className="font-semibold text-gray-900 text-base">2. Proposed Projects</h3>
              <p>
                References to our integrated e-waste collection, dismantling, and recycling facility describe a proposed project with a planned capacity of 5,000 MT/year under development.
              </p>
              <h3 className="font-semibold text-gray-900 text-base">3. Intellectual Property</h3>
              <p>
                All company names, logos, product marks (including Xtrakick, Kings International, Vaanipath, Ayurvedic Magic, Mahi Records, and Bebo Studio) are the property of their respective owners.
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
