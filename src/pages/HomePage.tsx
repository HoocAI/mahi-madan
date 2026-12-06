import { useRef } from "react";
import { Reveal, AnimatedCounter, GravityCard } from "../components/Motion";
import { HeroGravityCards } from "../components/HeroGravityCards";

const imgIcon = "/assets/figma/8722baaa-5cae-49b4-9f0c-f7fa7d62a7ee.svg";
const imgIcon1 = "/assets/figma/6e582ff9-f794-4ef4-86fa-09d846cf86cc.svg";
const imgIcon2 = "/assets/figma/9e6ab1cc-0ae7-4cf1-9595-29d1ad804327.svg";
const imgRing = "/assets/figma/b5e54ebe-8045-4af5-91c3-0cedaaaee323.svg";
const imgRing1 = "/assets/figma/49c8310f-24bb-4afa-96fb-59117a49d698.svg";
const imgIcon3 = "/assets/figma/5867794b-2928-4cf6-b0f6-c231127726f5.svg";
const imgIcon4 = "/assets/figma/4455a992-4e10-4097-bb45-e60605712bf2.svg";
const imgGlow = "/assets/figma/2a4e273b-4c42-48e0-9a3e-fe1019cd0300.svg";
const imgIcon5 = "/assets/figma/b0b5f90c-a682-4fd2-b7fc-e40f3c7d0da7.svg";
const imgGlow1 = "/assets/figma/e3dd9dfc-d57a-48d6-be8e-c5da8a0d8970.svg";
const imgRing2 = "/assets/figma/328d9041-d254-4ee2-835b-3b11d98e2774.svg";
const imgRing3 = "/assets/figma/c1881045-f104-4092-ae18-5ad0725b598b.svg";
const imgRing4 = "/assets/figma/771b6fa6-eba5-47bf-b6a2-44aa9a8400e6.svg";
const imgGlow2 = "/assets/figma/52752380-6157-46a7-a3d1-71a6f1aa8f14.svg";
const imgFrame = "/assets/figma/666b9404-978c-4097-a2df-7e5b86e60008.svg";
const imgEllipse = "/assets/figma/380132fc-cc59-465a-a181-0701624ca03d.svg";
const imgIcon6 = "/assets/figma/550687a8-0642-44e7-bf52-8f65d596a341.svg";
const imgIcon7 = "/assets/figma/31189810-1321-458a-82cc-8d7df0d4207f.svg";
const imgEllipse1 = "/assets/figma/33de5a03-c2f8-4d07-968f-88c7f6f8a069.svg";
const imgIconArrow = "/assets/figma/2aebcecf-7242-4c44-8325-02ba9e2ecd92.svg";
const imgIcon8 = "/assets/figma/74bada78-394e-4224-a17e-fe2711db30a2.svg";
const imgRing5 = "/assets/figma/ea819686-8e81-4dac-a06f-61f9ba17ff37.svg";
const imgRing6 = "/assets/figma/f012189b-55f0-4c50-91df-f5ad4b858a73.svg";
const imgIcon9 = "/assets/figma/faaed536-c97f-499e-93b3-d8603d3baf9a.svg";
const imgIcon10 = "/assets/figma/005f3ab5-d7a1-4145-b1b1-2643397ebf42.svg";
const imgIcon11 = "/assets/figma/bd80f8c9-00ea-4de6-b1ec-006c5b2b18bf.svg";
const imgIcon12 = "/assets/figma/eb981a69-d3f0-45ad-81ed-dbf3a3cd0696.svg";
const imgIcon13 = "/assets/figma/ab402976-23da-436d-aace-4fd485c1eb1b.svg";
const imgRing7 = "/assets/figma/81bcf223-581b-41b5-8b84-39027fff2e9a.svg";
const imgRing8 = "/assets/figma/776fe61b-1c1e-403f-ba87-6f0b25fef4bf.svg";
const imgIconMsg = "/assets/figma/c458b7a9-cca3-4b81-9d6e-e4564a486df9.svg";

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

type BrandMiniCardProps = {
  className?: string;
  initial?: string;
  name?: string;
  tagline?: string;
  logoSrc?: string;
  onClick?: () => void;
  state?: "Default";
};

function BrandMiniCard({ className = "", initial = "V", name = "Vaanipath", tagline = "Spiritual App", logoSrc, onClick }: BrandMiniCardProps) {
  return (
    <GravityCard
      maxTilt={10}
      magneticPull={10}
      onClick={onClick}
      className={`cursor-pointer rounded-[20px] ${className}`}
    >
      <div className="group bg-gradient-to-b from-white to-[#FAF8FF] border border-[#E2D9F3]/90 p-6 rounded-[20px] shadow-[0_10px_28px_-6px_rgba(47,10,90,0.12),0_4px_12px_-4px_rgba(109,40,217,0.08)] group-hover:shadow-[0_22px_44px_-10px_rgba(47,10,90,0.22),0_8px_20px_-6px_rgba(109,40,217,0.16)] group-hover:border-purple-400/70 transition-all duration-300 flex flex-col justify-between gap-5 min-h-[176px] h-full w-full">
      <div className="flex items-center justify-between w-full">
        {logoSrc ? (
          <div className="w-[56px] h-[56px] rounded-[14px] bg-white border border-[#E2D9F3] overflow-hidden flex items-center justify-center shadow-[0_4px_12px_rgba(26,8,54,0.08)] group-hover:scale-105 transition-transform duration-300">
            <img src={logoSrc} alt={name} className="w-full h-full object-cover" />
          </div>
        ) : (
          <div className="w-[56px] h-[56px] rounded-[14px] bg-gradient-to-br from-[#1A0836] to-[#4C1D95] text-white flex items-center justify-center font-['Poppins:Medium'] text-[20px] shadow-[0_4px_12px_rgba(26,8,54,0.22)] group-hover:scale-105 transition-transform duration-300">
            {initial}
          </div>
        )}
        <div className="w-[38px] h-[38px] rounded-full bg-[var(--tint,#F5F2FA)] border border-[#E2D9F3]/60 flex items-center justify-center text-[color:var(--green,#6D28D9)] group-hover:bg-[var(--green,#6D28D9)] group-hover:text-white group-hover:border-transparent transition-all duration-300">
          <svg className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <line x1="7" y1="17" x2="17" y2="7"></line>
            <polyline points="7 7 17 7 17 17"></polyline>
          </svg>
        </div>
      </div>
      <div>
        <p className="font-['Poppins:SemiBold'] text-[18px] text-[color:var(--navy,#1A0836)] leading-snug">
          {name}
        </p>
        <p className="font-['Inter:Medium'] text-[13px] text-[color:var(--green-dark,#4C1D95)] mt-0.5">
          {tagline}
        </p>
      </div>
      </div>
    </GravityCard>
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
      className={`group flex-1 min-w-0 sm:min-w-[320px] rounded-[24px] lg:rounded-[28px] p-6 sm:p-8 lg:p-10 flex flex-col justify-between relative overflow-hidden shadow-[0_20px_50px_-12px_rgba(26,8,54,0.35)] hover:-translate-y-1.5 hover:shadow-[0_32px_64px_-12px_rgba(47,10,90,0.45)] text-white cursor-pointer transition-all duration-500 ${
        isGreen
          ? "bg-gradient-to-br from-[#2F0A5A] via-[#4C1D95] to-[#7C3AED]"
          : "bg-gradient-to-br from-[#07051B] via-[#1A0836] to-[#3B0E6E]"
      } ${className}`}
    >
      <div className="absolute -right-20 -top-20 w-72 h-72 rounded-full bg-purple-400/15 blur-3xl pointer-events-none group-hover:bg-purple-400/25 transition-colors duration-500" />
      <div className="flex items-center justify-end w-full mb-6 relative z-10">
        <span className="px-4 py-1.5 rounded-full text-[12px] font-medium bg-white/15 backdrop-blur-md border border-white/25">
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
          <div className="absolute inset-0 bg-purple-500/30 blur-2xl rounded-full group-hover:bg-purple-400/40 transition-colors duration-500" />
          <img src="/assets/logos/xtrakick-can.png" alt="Xtrakick 250 ml Can" className="relative z-10 h-[255px] w-auto object-contain drop-shadow-[0_18px_28px_rgba(0,0,0,0.5)] group-hover:scale-105 group-hover:-rotate-2 transition-transform duration-500" />
        </div>
      )}

      <div className="flex items-center gap-3 font-['Poppins:Medium'] text-[15px] relative z-10">
        <span>{cta}</span>
        <div className="w-10 h-10 rounded-full bg-white/15 border border-white/30 flex items-center justify-center group-hover:bg-white group-hover:text-[#1A0836] transition-all duration-300">
          <svg className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <line x1="5" y1="12" x2="19" y2="12"></line>
            <polyline points="12 5 19 12 12 19"></polyline>
          </svg>
        </div>
      </div>
    </div>
  );
}

export default function HomePage({ onNavigate }: { onNavigate: (page: string) => void }) {
  const heroRef = useRef<HTMLDivElement>(null);

  return (
    <div className="bg-[var(--white,white)] content-stretch flex flex-col items-start relative size-full" data-node-id="60:2" data-name="Home">
      
      <div ref={heroRef} className="content-stretch flex flex-col min-h-[600px] lg:h-[900px] items-start pt-12 pb-10 lg:pt-[84px] lg:pb-0 px-5 sm:px-8 md:px-12 lg:px-[120px] relative shrink-0 w-full overflow-hidden" data-node-id="60:22" data-name="Hero">
        <div className="absolute h-full lg:h-[900px] left-0 overflow-clip top-0 w-full" data-node-id="60:23" style={{ backgroundImage: "linear-gradient(147.9946167919165deg, rgb(7, 5, 27) 7.0711%, rgb(18, 7, 45) 49.498%, rgb(47, 10, 90) 77.782%)" }} data-name="Hero background">
          <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:64px_64px] pointer-events-none" />
          <div className="absolute -left-24 top-12 size-[420px] rounded-full bg-purple-600/20 blur-3xl animate-aurora pointer-events-none" />
          <div className="absolute left-[850px] size-[560px] top-[20px]" data-node-id="60:24" data-name="ring">
            <div className="w-full h-full rounded-full border border-white/15 pointer-events-none" />
          </div>
          <div className="absolute left-[720px] size-[820px] top-[-110px]" data-node-id="60:25" data-name="ring">
            <div className="w-full h-full rounded-full border border-white/15 pointer-events-none" />
          </div>
          <div className="absolute left-[590px] size-[1080px] top-[-240px]" data-node-id="60:26" data-name="ring">
            <div className="w-full h-full rounded-full border border-white/15 pointer-events-none" />
          </div>
          <div className="absolute left-[900px] size-[460px] top-[40px]" data-node-id="60:27" data-name="glow">
            <div className="absolute inset-[-32.61%]">
              <div className="w-full h-full rounded-full bg-purple-500/20 blur-3xl pointer-events-none" />
            </div>
          </div>
          <div className="absolute content-stretch flex flex-col gap-[14px] items-start left-[1200px] overflow-clip top-[560px]" data-node-id="60:28" data-name="Dot grid">
            <div className="h-[3px] relative shrink-0 w-[190px]" data-node-id="60:29" data-name="Frame">
              <div className="w-full h-full flex justify-between items-center pointer-events-none">{Array.from({length:12}).map((_,i)=><span key={i} className="size-[3px] rounded-full bg-white/25" />)}</div>
            </div>
            <div className="h-[3px] relative shrink-0 w-[190px]" data-node-id="60:42" data-name="Frame">
              <div className="w-full h-full flex justify-between items-center pointer-events-none">{Array.from({length:12}).map((_,i)=><span key={i} className="size-[3px] rounded-full bg-white/25" />)}</div>
            </div>
            <div className="h-[3px] relative shrink-0 w-[190px]" data-node-id="60:55" data-name="Frame">
              <div className="w-full h-full flex justify-between items-center pointer-events-none">{Array.from({length:12}).map((_,i)=><span key={i} className="size-[3px] rounded-full bg-white/25" />)}</div>
            </div>
            <div className="h-[3px] relative shrink-0 w-[190px]" data-node-id="60:68" data-name="Frame">
              <div className="w-full h-full flex justify-between items-center pointer-events-none">{Array.from({length:12}).map((_,i)=><span key={i} className="size-[3px] rounded-full bg-white/25" />)}</div>
            </div>
            <div className="h-[3px] relative shrink-0 w-[190px]" data-node-id="60:81" data-name="Frame">
              <div className="w-full h-full flex justify-between items-center pointer-events-none">{Array.from({length:12}).map((_,i)=><span key={i} className="size-[3px] rounded-full bg-white/25" />)}</div>
            </div>
            <div className="h-[3px] relative shrink-0 w-[190px]" data-node-id="60:94" data-name="Frame">
              <div className="w-full h-full flex justify-between items-center pointer-events-none">{Array.from({length:12}).map((_,i)=><span key={i} className="size-[3px] rounded-full bg-white/25" />)}</div>
            </div>
          </div>
        </div>
        <div className="content-stretch flex gap-[48px] items-start overflow-clip relative shrink-0 w-full" data-node-id="60:107" data-name="Hero / Content">
          <div className="content-stretch flex flex-col gap-[20px] lg:gap-[26px] items-start overflow-clip relative shrink-0 w-full max-w-[620px]" data-node-id="60:108" data-name="Hero / Text">
            <p className="[word-break:break-word] font-['Poppins:SemiBold'] leading-[1.08] min-w-full not-italic relative shrink-0 text-[36px] sm:text-[48px] lg:text-[64px] text-[color:var(--white,white)] tracking-[-0.96px] w-[min-content]" data-node-id="60:112">
              Mahi Madan India Private Limited
            </p>
            <p className="[word-break:break-word] font-['Poppins:Medium'] leading-[0] min-w-full not-italic relative shrink-0 text-[18px] lg:text-[22px] text-[color:var(--white,white)] w-[min-content]" data-node-id="60:113">
              <span className="leading-[1.4]">{`Importing global brands. `}</span>
              <span className="leading-[1.4] text-[color:var(--green-light,#C084FC)]">Building sustainable businesses.</span>
            </p>
            <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[1.66] not-italic relative shrink-0 text-[15px] lg:text-[17px] text-[rgba(255,255,255,0.78)] w-full max-w-[560px]" data-node-id="60:114">
              From Ludhiana, Punjab, we bring international consumer products to Indian markets and are developing an integrated e-waste recycling facility.
            </p>
            <div className="content-stretch flex flex-wrap gap-[12px] items-start overflow-clip pt-[8px] relative shrink-0" data-node-id="60:115" data-name="Hero / Buttons">
              <Button onClick={() => onNavigate("contact")} className="bg-[var(--green,#6D28D9)] content-stretch flex gap-[10px] items-center justify-center pl-[22px] pr-[18px] lg:pl-[26px] lg:pr-[22px] py-[13px] lg:py-[15px] relative rounded-[10px] shrink-0" />
              <Button className="bg-[var(--white,white)] content-stretch flex gap-[10px] items-center justify-center pl-[22px] pr-[18px] lg:pl-[26px] lg:pr-[22px] py-[13px] lg:py-[15px] relative rounded-[10px] shrink-0" kind="Light" label="Our Businesses" onClick={() => onNavigate("businesses")} />
            </div>
            <div className="content-stretch flex flex-wrap gap-x-5 gap-y-2.5 lg:gap-[24px] items-start overflow-clip pt-[10px] relative shrink-0" data-node-id="60:124" data-name="Trust row">
              <div className="content-stretch flex gap-[8px] items-center overflow-clip relative shrink-0" data-node-id="60:125" data-name="Frame">
                <div className="relative shrink-0 size-[18px]" data-node-id="60:126" data-name="icon">
                  <svg className="w-full h-full text-[color:var(--green-light,#C084FC)]" fill="none" stroke="currentColor" strokeWidth="2.2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
                </div>
                <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[normal] not-italic relative shrink-0 text-[14px] text-[rgba(255,255,255,0.78)] whitespace-nowrap" data-node-id="60:129">
                  Registered company
                </p>
              </div>
              <div className="content-stretch flex gap-[8px] items-center overflow-clip relative shrink-0" data-node-id="60:130" data-name="Frame">
                <div className="relative shrink-0 size-[18px]" data-node-id="60:131" data-name="icon">
                  <svg className="w-full h-full text-[color:var(--green-light,#C084FC)]" fill="none" stroke="currentColor" strokeWidth="2.2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
                </div>
                <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[normal] not-italic relative shrink-0 text-[14px] text-[rgba(255,255,255,0.78)] whitespace-nowrap" data-node-id="60:134">
                  Genuine imported brand
                </p>
              </div>
              <div className="content-stretch flex gap-[8px] items-center overflow-clip relative shrink-0" data-node-id="60:135" data-name="Frame">
                <div className="relative shrink-0 size-[18px]" data-node-id="60:136" data-name="icon">
                  <svg className="w-full h-full text-[color:var(--green-light,#C084FC)]" fill="none" stroke="currentColor" strokeWidth="2.2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
                </div>
                <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[normal] not-italic relative shrink-0 text-[14px] text-[rgba(255,255,255,0.78)] whitespace-nowrap" data-node-id="60:139">
                  No middlemen
                </p>
              </div>
            </div>
          </div>
        </div>
        <div className="hidden lg:block">
          <HeroGravityCards heroRef={heroRef} onNavigate={onNavigate} />
        </div>
        <div className="[word-break:break-word] relative lg:absolute bg-white/95 backdrop-blur-xl border border-[#E2D9F3] content-stretch grid grid-cols-2 lg:flex h-auto lg:h-[144px] items-center lg:left-[120px] lg:right-[120px] mt-10 lg:mt-0 not-italic overflow-clip rounded-[20px] lg:rounded-[28px] shadow-[0_24px_60px_-12px_rgba(26,8,54,0.22)] lg:top-[672px] w-full lg:w-auto lg:max-w-[1200px] z-20" data-node-id="60:177" data-name="Stats card">
          <div className="border-[var(--line,#E2D9F3)] border-r border-b lg:border-b-0 border-solid content-stretch flex flex-[1_0_0] flex-col gap-[4px] h-full items-start justify-center min-w-px overflow-clip p-5 lg:pl-[36px] lg:pr-[28px] relative" data-node-id="60:178" data-name="Stat">
            <p className="font-['Poppins:SemiBold'] leading-[normal] relative shrink-0 text-[28px] lg:text-[40px] text-[color:var(--green,#6D28D9)] tracking-[-0.4px] whitespace-nowrap" data-node-id="60:179">
              <AnimatedCounter end={2019} formatComma={false} />
            </p>
            <p className="font-['Inter:Regular'] font-normal leading-[1.4] min-w-full relative shrink-0 text-[13px] lg:text-[14px] text-[color:var(--text,#4A4358)]" data-node-id="60:180">
              Year of incorporation
            </p>
          </div>
          <div className="border-[var(--line,#E2D9F3)] lg:border-r border-b lg:border-b-0 border-solid content-stretch flex flex-[1_0_0] flex-col gap-[4px] h-full items-start justify-center min-w-px overflow-clip p-5 lg:pl-[36px] lg:pr-[28px] relative" data-node-id="60:181" data-name="Stat">
            <p className="font-['Poppins:SemiBold'] leading-[normal] relative shrink-0 text-[28px] lg:text-[40px] text-[color:var(--green,#6D28D9)] tracking-[-0.4px] whitespace-nowrap" data-node-id="60:182">
              <AnimatedCounter end={5000} suffix=" MT" />
            </p>
            <p className="font-['Inter:Regular'] font-normal leading-[1.4] min-w-full relative shrink-0 text-[13px] lg:text-[14px] text-[color:var(--text,#4A4358)]" data-node-id="60:183">
              Proposed e-waste capacity per year
            </p>
          </div>
          <div className="border-[var(--line,#E2D9F3)] border-r border-solid content-stretch flex flex-[1_0_0] flex-col gap-[4px] h-full items-start justify-center min-w-px overflow-clip p-5 lg:pl-[36px] lg:pr-[28px] relative" data-node-id="60:184" data-name="Stat">
            <p className="font-['Poppins:SemiBold'] leading-[normal] relative shrink-0 text-[28px] lg:text-[40px] text-[color:var(--green,#6D28D9)] tracking-[-0.4px] whitespace-nowrap" data-node-id="60:185">
              <AnimatedCounter end={5} />
            </p>
            <p className="font-['Inter:Regular'] font-normal leading-[1.4] min-w-full relative shrink-0 text-[13px] lg:text-[14px] text-[color:var(--text,#4A4358)]" data-node-id="60:186">
              Group businesses
            </p>
          </div>
          <div className="content-stretch flex flex-[1_0_0] flex-col gap-[4px] h-full items-start justify-center min-w-px overflow-clip p-5 lg:pl-[36px] lg:pr-[28px] relative" data-node-id="60:187" data-name="Stat">
            <p className="font-['Poppins:SemiBold'] leading-[normal] relative shrink-0 text-[28px] lg:text-[40px] text-[color:var(--green,#6D28D9)] tracking-[-0.4px] whitespace-nowrap" data-node-id="60:188">
              <AnimatedCounter end={2} />
            </p>
            <p className="font-['Inter:Regular'] font-normal leading-[1.4] min-w-full relative shrink-0 text-[13px] lg:text-[14px] text-[color:var(--text,#4A4358)]" data-node-id="60:189">
              International partners
            </p>
          </div>
        </div>
      </div>
      <div className="bg-[var(--tint,white)] content-stretch flex flex-col gap-[32px] lg:gap-[40px] items-start overflow-clip px-5 sm:px-8 md:px-12 lg:px-[120px] py-14 lg:py-[104px] relative shrink-0 w-full" data-node-id="73:228" data-name="What We Do (teaser)">
        <div className="content-stretch flex items-end justify-between overflow-clip relative shrink-0 w-full" data-node-id="73:229" data-name="Heading row">
          <div className="[word-break:break-word] content-stretch flex flex-col gap-[12px] items-start not-italic overflow-clip relative shrink-0 w-full" data-node-id="73:230" data-name="Section heading">
            <p className="font-['Poppins:SemiBold'] leading-[1.12] relative shrink-0 text-[30px] lg:text-[42px] text-[color:var(--navy,#1A0836)] tracking-[-0.336px]" data-node-id="73:231">
              What We Do
            </p>
            <p className="font-['Inter:Regular'] font-normal leading-[1.6] relative shrink-0 text-[15px] lg:text-[17px] text-[color:var(--text,#4A4358)] w-full max-w-[620px]" data-node-id="73:232">
              Two businesses, one clear focus: genuine products and responsible growth.
            </p>
          </div>
        </div>
        <Reveal className="w-full" delay={80}>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-[24px] py-2 relative shrink-0 w-full" data-node-id="73:233" data-name="Feature cards">
            <FeatureCard body="We are the importer of Xtrakick, a 250 ml energy drink from Kings International, Portugal. We are building our dealer and distributor network across India." className="content-stretch flex flex-col min-h-[290px] lg:h-[390px] items-start justify-between overflow-clip p-7 lg:p-[40px] relative rounded-[24px] shadow-[0px_14px_32px_0px_rgba(26,8,54,0.18)]" cta="Explore Xtrakick" onClick={() => onNavigate("xtrakick")} />
            <FeatureCard body="An integrated e-waste collection, dismantling and recycling facility with a proposed capacity of 5,000 metric tonnes per year." className="content-stretch flex flex-col min-h-[290px] lg:h-[390px] items-start justify-between overflow-clip p-7 lg:p-[40px] relative rounded-[24px] shadow-[0px_14px_32px_0px_rgba(26,8,54,0.18)]" cta="Explore the project" onClick={() => onNavigate("businesses")} tag="Upcoming Project" theme="Green" title="E-Waste Recycling" />
          </div>
        </Reveal>
      </div>
      <div className="bg-[var(--white,white)] marquee-mask overflow-hidden py-6 lg:py-[40px] relative shrink-0 w-full select-none border-y border-[#E2D9F3]/60" data-node-id="60:234" data-name="Brand marquee">
        <div className="animate-marquee items-center">
          {[0, 1].map((dup) => (
            <div key={dup} className="flex items-center gap-[44px] pr-[44px] shrink-0">
              {[
                { name: 'Xtrakick', bold: true, action: () => onNavigate('xtrakick') },
                { name: 'Vaanipath', bold: false, action: () => window.open('https://play.google.com/store/apps/details?id=com.vaanipath.vaanipath', '_blank', 'noopener,noreferrer') },
                { name: 'Ayurvedic Magic', bold: true, action: () => window.open('https://ayurvedicmagic.com', '_blank', 'noopener,noreferrer') },
                { name: 'Import and Export', bold: false, action: () => onNavigate('contact') },
                { name: 'Mahi Records', bold: true, action: () => onNavigate('group') },
                { name: 'Bebo Studio', bold: false, action: () => window.open('https://thebebostudio.com', '_blank', 'noopener,noreferrer') },
              ].map((item, idx) => (
                <div key={idx} className="flex items-center gap-[44px] shrink-0">
                  <button
                    type="button"
                    onClick={item.action}
                    className={`cursor-pointer font-['Poppins:SemiBold'] leading-[normal] text-[28px] sm:text-[40px] lg:text-[54px] tracking-[-0.54px] whitespace-nowrap transition-all duration-300 hover:text-[#6D28D9] hover:scale-105 ${
                      item.bold ? 'text-[rgba(26,8,54,0.22)]' : 'text-[rgba(26,8,54,0.12)]'
                    }`}
                  >
                    {item.name}
                  </button>
                  <div className="shrink-0 size-[12px] rounded-full bg-[var(--green,#6D28D9)] opacity-40" />
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
      <div className="bg-[var(--white,white)] content-stretch flex flex-col gap-[32px] lg:gap-[48px] items-start overflow-clip px-5 sm:px-8 md:px-12 lg:px-[120px] py-14 lg:py-[104px] relative shrink-0 w-full" data-node-id="73:289" data-name="Group Businesses (teaser)">
        <div className="content-stretch flex flex-col sm:flex-row sm:items-start justify-between gap-4 overflow-clip relative shrink-0 w-full" data-node-id="73:290" data-name="Heading row">
          <div className="[word-break:break-word] content-stretch flex flex-col gap-[12px] items-start not-italic overflow-clip relative shrink-0 w-full max-w-[640px]" data-node-id="73:291" data-name="Section heading">
            <p className="font-['Poppins:SemiBold'] leading-[1.12] relative shrink-0 text-[30px] lg:text-[42px] text-[color:var(--navy,#1A0836)] tracking-[-0.336px] w-full" data-node-id="73:292">
              Our Group Businesses
            </p>
            <p className="font-['Inter:Regular'] font-normal leading-[1.6] relative shrink-0 text-[15px] lg:text-[17px] text-[color:var(--text,#4A4358)] w-full" data-node-id="73:293">
              Beyond import and recycling, the Mahi Madan group is building brands in wellness, spirituality, music and film, fashion and trade.
            </p>
          </div>
          <div onClick={() => onNavigate("group")} className="cursor-pointer content-stretch flex gap-[8px] items-center relative shrink-0 hover:opacity-80 transition-opacity" data-node-id="73:294" data-name="Link / View all">
            <p className="[word-break:break-word] font-['Poppins:Medium'] leading-[normal] not-italic relative shrink-0 text-[15px] text-[color:var(--green-dark,#4C1D95)] whitespace-nowrap" data-node-id="73:295">
              View all
            </p>
            <div className="relative shrink-0 size-[18px]" data-node-id="73:296" data-name="icon/arrow">
              <svg className="w-full h-full text-[color:var(--green,#6D28D9)]" fill="none" stroke="currentColor" strokeWidth="2.2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14m-7-7l7 7-7 7"/></svg>
            </div>
          </div>
        </div>
        <Reveal className="w-full" delay={80}>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 lg:gap-[18px] py-3 relative shrink-0 w-full" data-node-id="73:299" data-name="Brand cards">
            <BrandMiniCard onClick={() => window.open('https://play.google.com/store/apps/details?id=com.vaanipath.vaanipath', '_blank', 'noopener,noreferrer')} logoSrc="/assets/logos/vaanipath.png" className="min-w-0" />
            <BrandMiniCard onClick={() => window.open('https://ayurvedicmagic.com', '_blank', 'noopener,noreferrer')} logoSrc="/assets/logos/ayurvedic-magic.png" className="min-w-0" initial="A" name="Ayurvedic Magic" tagline="Ayurvedic Wellness" />
            <BrandMiniCard onClick={() => onNavigate("contact")} className="min-w-0" initial="IE" name="Import and Export" tagline="Grocery to Europe" />
            <BrandMiniCard onClick={() => window.open('https://www.youtube.com/results?search_query=Mahi+Records', '_blank', 'noopener,noreferrer')} logoSrc="/assets/logos/mahi-records.png" className="min-w-0" initial="M" name="Mahi Records" tagline="Music and Film" />
            <BrandMiniCard onClick={() => window.open('https://thebebostudio.com', '_blank', 'noopener,noreferrer')} logoSrc="/assets/logos/bebo-studio.png" className="min-w-0" initial="B" name="Bebo Studio" tagline="Women's Fashion" />
          </div>
        </Reveal>
      </div>
      <div className="bg-[var(--tint,#F5F2FA)] content-stretch flex flex-col gap-[32px] lg:gap-[40px] items-start overflow-clip px-5 sm:px-8 md:px-12 lg:px-[120px] py-14 lg:py-[104px] relative shrink-0 w-full" data-node-id="73:236" data-name="Why Us (teaser)">
        <div className="content-stretch flex flex-wrap items-end justify-between gap-4 overflow-clip relative shrink-0 w-full" data-node-id="73:237" data-name="Frame">
          <div className="content-stretch flex flex-col items-start overflow-clip relative shrink-0" data-node-id="73:238" data-name="Section heading">
            <p className="[word-break:break-word] font-['Poppins:SemiBold'] leading-[1.12] not-italic relative shrink-0 text-[30px] lg:text-[42px] text-[color:var(--navy,#1A0836)] tracking-[-0.336px]" data-node-id="73:239">
              Why Work With Us
            </p>
          </div>
          <div onClick={() => onNavigate("why-us")} className="cursor-pointer content-stretch flex gap-[8px] items-center relative shrink-0 hover:opacity-80 transition-opacity" data-node-id="73:240" data-name="Link / Why Us">
            <p className="[word-break:break-word] font-['Poppins:Medium'] leading-[normal] not-italic relative shrink-0 text-[15px] text-[color:var(--green-dark,#4C1D95)] whitespace-nowrap" data-node-id="73:241">
              About us
            </p>
            <div className="relative shrink-0 size-[18px]" data-node-id="73:242" data-name="icon">
              <svg className="w-full h-full text-[color:var(--green,#6D28D9)]" fill="none" stroke="currentColor" strokeWidth="2.2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14m-7-7l7 7-7 7"/></svg>
            </div>
          </div>
        </div>
        <Reveal className="w-full" delay={80}>
          <div className="content-stretch flex flex-col lg:flex-row gap-[20px] h-auto lg:h-[540px] items-start py-2 relative shrink-0 w-full" data-node-id="73:244" data-name="Bento">
          <div className="content-stretch flex flex-col h-auto lg:h-full items-start justify-between gap-8 lg:gap-0 overflow-clip p-7 lg:p-[36px] relative rounded-[26px] shadow-[0_20px_48px_-12px_rgba(18,7,45,0.45)] shrink-0 w-full lg:w-[440px]" data-node-id="73:245" style={{ backgroundImage: "linear-gradient(129.17365797044422deg, rgb(18, 7, 45) 7.0711%, rgb(47, 10, 90) 77.782%)" }} data-name="Why / Registered">
            <div className="absolute left-[36px] size-[300px] top-[36px]" data-node-id="73:246" data-name="ring">
              <div className="w-full h-full rounded-full border border-white/15 pointer-events-none" />
            </div>
            <div className="absolute left-[36px] size-[460px] top-[36px]" data-node-id="73:247" data-name="ring">
              <div className="w-full h-full rounded-full border border-white/15 pointer-events-none" />
            </div>
            <div className="bg-[rgba(255,255,255,0.14)] content-stretch flex flex-col items-center justify-center overflow-clip relative rounded-[14px] shrink-0 size-[56px]" data-node-id="73:248" data-name="Icon tile">
              <div className="relative shrink-0 size-[24px]" data-node-id="73:249" data-name="icon">
                <svg className="w-full h-full text-purple-200" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"/></svg>
              </div>
            </div>
            <div className="content-stretch flex flex-col gap-[12px] items-start overflow-clip relative shrink-0 w-full" data-node-id="73:252" data-name="Frame">
              <p className="[word-break:break-word] font-['Poppins:SemiBold'] leading-[1.15] min-w-full not-italic relative shrink-0 text-[28px] text-[color:var(--white,white)] w-[min-content]" data-node-id="73:253">
                Registered company
              </p>
              <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[1.6] min-w-full not-italic relative shrink-0 text-[16px] text-[rgba(255,255,255,0.8)] w-[min-content]" data-node-id="73:254">
                Incorporated under the Companies Act.
              </p>
              <div className="bg-[rgba(255,255,255,0.12)] border border-[rgba(255,255,255,0.25)] border-solid content-stretch flex items-start overflow-clip px-[14px] py-[9px] relative rounded-[100px] shrink-0" data-node-id="73:255" data-name="Frame">
                <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[normal] not-italic relative shrink-0 text-[12px] sm:text-[13px] text-[color:var(--white,white)]" data-node-id="73:256">
                  CIN U92140PB2019PTC049866
                </p>
              </div>
            </div>
          </div>
          <div className="content-stretch flex flex-[1_0_0] flex-col gap-[20px] h-full items-start min-w-px overflow-clip relative" data-node-id="73:257" data-name="Why / Cards">
            <div className="content-stretch flex flex-col sm:flex-row flex-[1_0_0] gap-[20px] items-start min-h-px overflow-clip relative w-full" data-node-id="73:258" data-name="Frame">
              <div className="bg-[var(--white,white)] border border-[var(--line,#E2D9F3)] border-solid content-stretch flex flex-[1_0_0] flex-col gap-[14px] h-full items-start min-w-px overflow-clip p-[28px] relative rounded-[22px] bg-gradient-to-b from-white to-[#FAF8FF] shadow-[0_12px_30px_-8px_rgba(47,10,90,0.12),0_4px_12px_-4px_rgba(109,40,217,0.06)] hover:-translate-y-1 hover:shadow-[0_22px_42px_-10px_rgba(47,10,90,0.2)] transition-all duration-300" data-node-id="73:259" data-name="Why / Genuine imported brand">
                <div className="bg-[var(--tint,#F5F2FA)] content-stretch flex flex-col items-center justify-center overflow-clip relative rounded-[14px] shrink-0 size-[48px]" data-node-id="73:260" data-name="Icon tile">
                  <div className="relative shrink-0 size-[24px]" data-node-id="73:261" data-name="icon">
                    <svg className="w-full h-full text-[color:var(--green,#6D28D9)]" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z"/></svg>
                  </div>
                </div>
                <p className="[word-break:break-word] font-['Poppins:Medium'] leading-[normal] min-w-full not-italic relative shrink-0 text-[18px] text-[color:var(--navy,#1A0836)] w-[min-content]" data-node-id="73:264">
                  Genuine imported brand
                </p>
                <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[1.6] min-w-full not-italic relative shrink-0 text-[14px] text-[color:var(--text,#4A4358)] w-[min-content]" data-node-id="73:265">
                  Xtrakick is owned by Kings International, Portugal. We are the importer for India.
                </p>
              </div>
              <div className="bg-[var(--white,white)] border border-[var(--line,#E2D9F3)] border-solid content-stretch flex flex-[1_0_0] flex-col gap-[14px] h-full items-start min-w-px overflow-clip p-[28px] relative rounded-[22px] bg-gradient-to-b from-white to-[#FAF8FF] shadow-[0_12px_30px_-8px_rgba(47,10,90,0.12),0_4px_12px_-4px_rgba(109,40,217,0.06)] hover:-translate-y-1 hover:shadow-[0_22px_42px_-10px_rgba(47,10,90,0.2)] transition-all duration-300" data-node-id="73:266" data-name="Why / Clear product information">
                <div className="bg-[var(--tint,#F5F2FA)] content-stretch flex flex-col items-center justify-center overflow-clip relative rounded-[14px] shrink-0 size-[48px]" data-node-id="73:267" data-name="Icon tile">
                  <div className="relative shrink-0 size-[24px]" data-node-id="73:268" data-name="icon">
                    <svg className="w-full h-full text-[color:var(--green,#6D28D9)]" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/></svg>
                  </div>
                </div>
                <p className="[word-break:break-word] font-['Poppins:Medium'] leading-[normal] min-w-full not-italic relative shrink-0 text-[18px] text-[color:var(--navy,#1A0836)] w-[min-content]" data-node-id="73:271">
                  Clear product information
                </p>
                <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[1.6] min-w-full not-italic relative shrink-0 text-[14px] text-[color:var(--text,#4A4358)] w-[min-content]" data-node-id="73:272">
                  Full ingredients and nutrition details available for every pack.
                </p>
              </div>
            </div>
            <div className="content-stretch flex flex-col sm:flex-row flex-[1_0_0] gap-[20px] items-start min-h-px overflow-clip relative w-full" data-node-id="73:273" data-name="Frame">
              <div className="bg-[var(--white,white)] border border-[var(--line,#E2D9F3)] border-solid content-stretch flex flex-[1_0_0] flex-col gap-[14px] h-full items-start min-w-px overflow-clip p-[28px] relative rounded-[22px] bg-gradient-to-b from-white to-[#FAF8FF] shadow-[0_12px_30px_-8px_rgba(47,10,90,0.12),0_4px_12px_-4px_rgba(109,40,217,0.06)] hover:-translate-y-1 hover:shadow-[0_22px_42px_-10px_rgba(47,10,90,0.2)] transition-all duration-300" data-node-id="73:274" data-name="Why / Responsible growth">
                <div className="bg-[var(--tint,#F5F2FA)] content-stretch flex flex-col items-center justify-center overflow-clip relative rounded-[14px] shrink-0 size-[48px]" data-node-id="73:275" data-name="Icon tile">
                  <div className="relative shrink-0 size-[24px]" data-node-id="73:276" data-name="icon">
                    <svg className="w-full h-full text-[color:var(--green,#6D28D9)]" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"/></svg>
                  </div>
                </div>
                <p className="[word-break:break-word] font-['Poppins:Medium'] leading-[normal] min-w-full not-italic relative shrink-0 text-[18px] text-[color:var(--navy,#1A0836)] w-[min-content]" data-node-id="73:281">
                  Responsible growth
                </p>
                <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[1.6] min-w-full not-italic relative shrink-0 text-[14px] text-[color:var(--text,#4A4358)] w-[min-content]" data-node-id="73:282">
                  Our upcoming e-waste facility is planned at 5,000 MT per year.
                </p>
              </div>
              <div className="bg-[var(--white,white)] border border-[var(--line,#E2D9F3)] border-solid content-stretch flex flex-[1_0_0] flex-col gap-[14px] h-full items-start min-w-px overflow-clip p-[28px] relative rounded-[22px] bg-gradient-to-b from-white to-[#FAF8FF] shadow-[0_12px_30px_-8px_rgba(47,10,90,0.12),0_4px_12px_-4px_rgba(109,40,217,0.06)] hover:-translate-y-1 hover:shadow-[0_22px_42px_-10px_rgba(47,10,90,0.2)] transition-all duration-300" data-node-id="73:283" data-name="Why / Direct contact">
                <div className="bg-[var(--tint,#F5F2FA)] content-stretch flex flex-col items-center justify-center overflow-clip relative rounded-[14px] shrink-0 size-[48px]" data-node-id="73:284" data-name="Icon tile">
                  <div className="relative shrink-0 size-[24px]" data-node-id="73:285" data-name="icon">
                    <svg className="w-full h-full text-[color:var(--green,#6D28D9)]" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"/></svg>
                  </div>
                </div>
                <p className="[word-break:break-word] font-['Poppins:Medium'] leading-[normal] min-w-full not-italic relative shrink-0 text-[18px] text-[color:var(--navy,#1A0836)] w-[min-content]" data-node-id="73:287">
                  Direct contact
                </p>
                <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[1.6] min-w-full not-italic relative shrink-0 text-[14px] text-[color:var(--text,#4A4358)] w-[min-content]" data-node-id="73:288">
                  You speak to the company directly, no middlemen.
                </p>
              </div>
            </div>
          </div>
        </div>
        </Reveal>
      </div>
          </div>
  );
}
