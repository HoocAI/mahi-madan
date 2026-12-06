const imgIcon = "/assets/figma/1f1620f8-6920-4493-b0c9-0d0e342f559b.svg";
const imgIcon1 = "/assets/figma/05d9dbe9-66e0-40e8-ae8f-270e0b24f194.svg";
const imgRing = "/assets/figma/a08051c9-f073-48b2-a7a0-1b905da5e375.svg";
const imgRing1 = "/assets/figma/736233a4-7755-4735-9169-5f6f3b718c51.svg";
const imgIcon2 = "/assets/figma/66607122-5036-4a41-bea2-38d91d799b65.svg";
const imgIcon3 = "/assets/figma/2a4012e7-79ed-477f-9f67-c2290a1cf3d5.svg";
const imgGlow = "/assets/figma/417c2271-8c4e-43ea-9be5-591a61f9777f.svg";
const imgIcon4 = "/assets/figma/9409aaaf-cac7-4733-b151-f4e0fbdf65f2.svg";
const imgGlow1 = "/assets/figma/b7b54cb2-0224-4dd5-a130-cdd53b6270e6.svg";
const imgRing2 = "/assets/figma/f82d75d1-5d96-439c-9725-6eeb3497f7fa.svg";
const imgRing3 = "/assets/figma/61555224-c50e-4500-925f-2aa7f747a63d.svg";
const imgRing4 = "/assets/figma/c2457d19-942b-4bc6-89ff-fef79c5938c9.svg";
const imgRing5 = "/assets/figma/86e21c1a-f959-41f9-940a-b506a97e6869.svg";
const imgIconMsg = "/assets/figma/592eb7d2-cb8b-491b-bd23-b6f9c39a9969.svg";

type ButtonProps = {
  className?: string;
  kind?: "Primary" | "Light";
  label?: string;
  state?: "Default";
  onClick?: () => void;
};

function Button({ className = "", kind = "Primary", label = "Become a Dealer", onClick }: ButtonProps) {
  const isLight = kind === "Light";
  return (
    <button
      type="button"
      onClick={onClick}
      className={`flex items-center justify-center gap-2 px-6 py-3.5 rounded-[10px] font-semibold text-[15px] transition-all transform hover:scale-[1.02] active:scale-[0.98] select-none ${
        isLight
          ? "bg-white text-[color:var(--navy,#1A0836)] hover:bg-slate-100"
          : "bg-[var(--green,#6D28D9)] text-white hover:bg-[#5B21B6]"
      } ${className}`}
    >
      <span>{label}</span>
      <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
        <line x1="5" y1="12" x2="19" y2="12"></line>
        <polyline points="12 5 19 12 12 19"></polyline>
      </svg>
    </button>
  );
}

type FeatureCardProps = {
  className?: string;
  body?: string;
  cta?: string;
  tag?: string;
  theme?: "Navy" | "Green";
  title?: string;
  onClick?: () => void;
  state?: "Default";
};

function FeatureCard({ className = "", body = "", cta = "Learn more", tag = "Import and Distribution", theme = "Navy", title = "Xtrakick Energy Drink", onClick }: FeatureCardProps) {
  const isGreen = theme === "Green";
  return (
    <div
      onClick={onClick}
      className={`flex-1 min-w-[320px] rounded-[24px] p-8 lg:p-10 flex flex-col justify-between relative overflow-hidden shadow-xl text-white cursor-pointer transition-transform hover:scale-[1.01] ${
        isGreen
          ? "bg-gradient-to-br from-[#4C1D95] to-[#7C3AED]"
          : "bg-gradient-to-br from-[#1A0836] to-[#2F0A5A]"
      } ${className}`}
      style={{ minHeight: "390px" }}
    >
      <div className="flex items-center justify-end w-full mb-6">
        <span className="px-3.5 py-1.5 rounded-full text-[12px] font-medium bg-white/15 border border-white/25">
          {tag}
        </span>
      </div>

      <div className="mb-6 relative z-10">
        <h3 className="font-['Poppins:SemiBold'] text-[28px] lg:text-[32px] leading-tight mb-3">
          {title}
        </h3>
        <p className="font-['Inter:Regular'] text-[15px] lg:text-[16px] text-white/85 leading-relaxed max-w-[340px]">
          {body}
        </p>
      </div>

      {!isGreen && (
        <div className="hidden sm:flex absolute right-10 bottom-5 top-16 w-[170px] items-center justify-center pointer-events-none">
          <div className="absolute inset-0 bg-purple-500/25 blur-2xl rounded-full" />
          <img src="/assets/logos/xtrakick-can.png" alt="Xtrakick 250 ml Can" className="relative z-10 h-[255px] w-auto object-contain drop-shadow-[0_18px_28px_rgba(0,0,0,0.5)]" />
        </div>
      )}

      <div className="flex items-center gap-3 font-['Poppins:Medium'] text-[15px]">
        <span>{cta}</span>
        <div className="w-9 h-9 rounded-full bg-white/15 border border-white/30 flex items-center justify-center">
          <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <line x1="5" y1="12" x2="19" y2="12"></line>
            <polyline points="12 5 19 12 12 19"></polyline>
          </svg>
        </div>
      </div>
    </div>
  );
}

export default function BusinessesPage({ onNavigate }: { onNavigate: (page: string) => void }) {
  return (
    <div className="bg-[var(--white,white)] content-stretch flex flex-col items-start relative size-full" data-node-id="73:487" data-name="Businesses">
      
      <div className="content-stretch flex flex-col gap-[18px] items-start overflow-clip px-[120px] py-[88px] relative shrink-0 w-full" data-node-id="73:438" style={{ backgroundImage: "linear-gradient(162.7185020318134deg, rgb(8, 31, 56) 0%, rgb(18, 7, 45) 71.429%)" }} data-name="Page banner">
        <div className="absolute left-[860px] size-[520px] top-[-160px]" data-node-id="73:439" data-name="ring">
          <div className="w-full h-full rounded-full border border-white/15 pointer-events-none" />
        </div>
        <div className="absolute left-[1000px] size-[640px] top-[-60px]" data-node-id="73:440" data-name="ring">
          <div className="w-full h-full rounded-full border border-white/15 pointer-events-none" />
        </div>
        <div className="absolute left-[-120px] size-[320px] top-[120px]" data-node-id="73:441" data-name="ring">
          <div className="w-full h-full rounded-full border border-white/15 pointer-events-none" />
        </div>
        <p className="[word-break:break-word] font-['Poppins:SemiBold'] leading-[1.12] not-italic relative shrink-0 text-[56px] text-[color:var(--white,white)] tracking-[-0.56px] w-[760px]" data-node-id="73:444">
          Our Businesses
        </p>
        <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[1.6] not-italic relative shrink-0 text-[18px] text-[color:var(--tint-2,#EDE9FE)] w-[680px]" data-node-id="73:445">
          Import and distribution today, e-waste recycling in the works.
        </p>
      </div>
      <div className="bg-[var(--white,white)] content-stretch flex flex-col gap-[40px] items-start overflow-clip px-[120px] py-[104px] relative shrink-0 w-full" data-node-id="60:190" data-name="What We Do">
        <div className="content-stretch flex items-end justify-between overflow-clip relative shrink-0 w-full" data-node-id="60:191" data-name="Heading row">
          <div className="[word-break:break-word] content-stretch flex flex-col gap-[12px] items-start not-italic overflow-clip relative shrink-0" data-node-id="60:192" data-name="Section heading">
            <p className="font-['Poppins:SemiBold'] leading-[1.12] relative shrink-0 text-[42px] text-[color:var(--navy,#1A0836)] tracking-[-0.336px] whitespace-nowrap" data-node-id="60:193">
              What We Do
            </p>
            <p className="font-['Inter:Regular'] font-normal leading-[1.6] relative shrink-0 text-[17px] text-[color:var(--text,#4A4358)] w-[620px]" data-node-id="60:194">
              Two businesses, one clear focus: genuine products and responsible growth.
            </p>
          </div>
        </div>
        <div className="content-stretch flex gap-[24px] items-start overflow-clip relative shrink-0 w-full" data-node-id="60:195" data-name="Feature cards">
          <FeatureCard body="We are the importer of Xtrakick, a 250 ml energy drink from Kings International, Portugal. We are building our dealer and distributor network across India." className="content-stretch flex flex-[1_0_0] flex-col h-[390px] items-start justify-between min-w-px overflow-clip p-[40px] relative rounded-[24px] shadow-[0px_14px_32px_0px_rgba(26,8,54,0.18)]" cta="Explore Xtrakick" onClick={() => onNavigate("xtrakick")} />
          <FeatureCard body="An integrated e-waste collection, dismantling and recycling facility with a proposed capacity of 5,000 metric tonnes per year." className="content-stretch flex flex-[1_0_0] flex-col h-[390px] items-start justify-between min-w-px overflow-clip p-[40px] relative rounded-[24px] shadow-[0px_14px_32px_0px_rgba(26,8,54,0.18)]" cta="Explore the project" onClick={() => onNavigate("businesses")} tag="Upcoming Project" theme="Green" title="E-Waste Recycling" />
        </div>
      </div>
          </div>
  );
}
