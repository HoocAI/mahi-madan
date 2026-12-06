import { GravityCard } from "../components/Motion";

const imgIcon = "/assets/figma/10d11291-0e7d-4fa5-bf6e-1d9e42ef0ef8.svg";
const imgIcon1 = "/assets/figma/3414ed0f-63f7-48e4-8334-a24617eb124c.svg";
const imgRing = "/assets/figma/641bd8c0-37a2-435d-a0f0-a1b7940ae9a7.svg";
const imgRing1 = "/assets/figma/65ca7c08-db93-4e7e-a62a-b1571b99aa26.svg";
const imgRing2 = "/assets/figma/9a58bdd8-a5ea-4ded-919c-6a1b085f2d86.svg";
const imgDot = "/assets/figma/ba10377a-c169-466e-9185-5ede442d7825.svg";
const imgRing3 = "/assets/figma/d68bfa8c-af85-481f-a4b9-74484693f72a.svg";
const imgIconMsg = "/assets/figma/9e3e1399-b0f1-4205-9c6d-684efdd11749.svg";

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

export default function GroupPage({ onNavigate }: { onNavigate: (page: string) => void }) {
  return (
    <div className="bg-[var(--white,white)] content-stretch flex flex-col items-start relative size-full" data-node-id="73:625" data-name="Group">
      
      <div className="content-stretch flex flex-col gap-[18px] items-start overflow-clip px-[120px] py-[88px] relative shrink-0 w-full" data-node-id="73:576" style={{ backgroundImage: "linear-gradient(161.32665168276628deg, rgb(8, 31, 56) 0%, rgb(18, 7, 45) 71.429%)" }} data-name="Page banner">
        <div className="absolute left-[860px] size-[520px] top-[-160px]" data-node-id="73:577" data-name="ring">
          <div className="w-full h-full rounded-full border border-white/15 pointer-events-none" />
        </div>
        <div className="absolute left-[1000px] size-[640px] top-[-60px]" data-node-id="73:578" data-name="ring">
          <div className="w-full h-full rounded-full border border-white/15 pointer-events-none" />
        </div>
        <div className="absolute left-[-120px] size-[320px] top-[120px]" data-node-id="73:579" data-name="ring">
          <div className="w-full h-full rounded-full border border-white/15 pointer-events-none" />
        </div>
        <p className="[word-break:break-word] font-['Poppins:SemiBold'] leading-[1.12] not-italic relative shrink-0 text-[56px] text-[color:var(--white,white)] tracking-[-0.56px] w-[760px]" data-node-id="73:582">
          Our Group Businesses
        </p>
        <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[1.6] not-italic relative shrink-0 text-[18px] text-[color:var(--tint-2,#EDE9FE)] w-[680px]" data-node-id="73:583">
          Beyond import and recycling, the Mahi Madan group is building brands in wellness, spirituality, music and film, fashion and trade.
        </p>
      </div>
      <div className="bg-[var(--white,white)] content-stretch flex flex-col gap-[48px] items-start overflow-clip px-[120px] py-[104px] relative shrink-0 w-full" data-node-id="70:63" data-name="Group Businesses">
        <div className="content-stretch flex gap-[24px] items-start py-2 relative shrink-0 w-full" data-node-id="70:67" data-name="Group row 1">
          <GravityCard
            maxTilt={7}
            magneticPull={8}
            onClick={() => window.open('https://play.google.com/store/apps/details?id=com.vaanipath.vaanipath', '_blank', 'noopener,noreferrer')}
            className="group cursor-pointer shrink-0 w-[588px] self-stretch rounded-[22px]"
          >
            <div
              className="bg-[var(--white,white)] border border-[var(--line,#E2D9F3)] group-hover:border-purple-400/70 border-solid content-stretch flex flex-col items-start overflow-clip relative rounded-[22px] h-full bg-gradient-to-b from-white to-[#FAF8FF] shadow-[0_14px_34px_-8px_rgba(47,10,90,0.14),0_4px_12px_-4px_rgba(109,40,217,0.08)] group-hover:shadow-[0_26px_52px_-12px_rgba(47,10,90,0.25)] transition-shadow duration-300 w-full"
              data-node-id="70:68"
              data-name="Group card / Vaanipath"
            >
            <div className="content-stretch flex h-[112px] items-center justify-between overflow-clip px-[28px] py-[22px] relative shrink-0 w-full" data-node-id="I70:68;58:120" style={{ backgroundImage: "linear-gradient(169.179763119109deg, rgb(237, 233, 254) 7.0711%, rgb(245, 242, 250) 77.782%)" }} data-name="Band">
              <p className="[word-break:break-word] absolute font-['Poppins:SemiBold'] leading-[normal] left-[440px] not-italic text-[150px] text-[rgba(26,8,54,0.06)] top-[-30px] whitespace-nowrap" data-node-id="I70:68;58:121">
                V
              </p>
              <div className="bg-white border border-[var(--line,#E2D9F3)] content-stretch flex flex-col items-center justify-center overflow-clip relative rounded-[16px] shrink-0 size-[64px] shadow-xs" data-node-id="I70:68;58:122" data-name="Logo tile">
                <img src="/assets/logos/vaanipath.png" alt="Vaanipath" className="w-full h-full object-cover" />
              </div>
              <div className="bg-[var(--white,white)] border border-[rgba(109,40,217,0.35)] border-solid content-stretch flex gap-[6px] items-center overflow-clip px-[12px] py-[5px] relative rounded-[100px] shrink-0" data-node-id="I70:68;58:124" data-name="Status pill">
                <div className="relative shrink-0 size-[7px]" data-node-id="I70:68;58:125" data-name="dot">
                  <div className="w-full h-full rounded-full bg-[var(--green,#6D28D9)]" />
                </div>
                <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[normal] not-italic relative shrink-0 text-[12px] text-[color:var(--green-dark,#4C1D95)] whitespace-nowrap" data-node-id="I70:68;58:126">
                  Live on Google Play
                </p>
              </div>
            </div>
            <div className="content-stretch flex flex-col gap-[14px] items-start overflow-clip pb-[28px] pt-[26px] px-[28px] relative shrink-0 w-full" data-node-id="I70:68;58:127" data-name="Body">
              <div className="[word-break:break-word] content-stretch flex flex-col gap-[3px] items-start leading-[normal] not-italic overflow-clip relative shrink-0 w-full" data-node-id="I70:68;58:128" data-name="Frame">
                <p className="font-['Poppins:SemiBold'] relative shrink-0 text-[24px] text-[color:var(--navy,#1A0836)] w-full" data-node-id="I70:68;58:129">
                  Vaanipath
                </p>
                <p className="font-['Inter:Medium'] font-medium relative shrink-0 text-[14px] text-[color:var(--green-dark,#4C1D95)] w-full" data-node-id="I70:68;58:130">
                  Spiritual App
                </p>
              </div>
              <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[1.68] min-w-full not-italic relative shrink-0 text-[15px] text-[color:var(--text,#4A4358)] w-[min-content]" data-node-id="I70:68;58:131">
                Vaanipath is a spiritual super-app bringing astrology, satsang and dharmik content to devotees in one place. Features include live and recorded satsang, astrologer consultations, daily panchang, hawan booking and donation options, with regional language support.
              </p>
              <div className="content-stretch flex gap-[10px] items-center overflow-clip pt-[6px] relative shrink-0" data-node-id="I70:68;58:132" data-name="CTA row">
                <p className="[word-break:break-word] font-['Poppins:Medium'] leading-[normal] not-italic relative shrink-0 text-[15px] text-[color:var(--navy,#1A0836)] whitespace-nowrap" data-node-id="I70:68;58:133">
                  Get the App
                </p>
                <div className="relative shrink-0 size-[18px]" data-node-id="I70:68;58:134" data-name="icon">
                  <svg className="w-full h-full text-[color:var(--green,#6D28D9)]" fill="none" stroke="currentColor" strokeWidth="2.2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14m-7-7l7 7-7 7"/></svg>
                </div>
              </div>
            </div>
            </div>
          </GravityCard>
          <GravityCard
            maxTilt={7}
            magneticPull={8}
            onClick={() => window.open('https://ayurvedicmagic.com', '_blank', 'noopener,noreferrer')}
            className="group cursor-pointer shrink-0 w-[588px] self-stretch rounded-[22px]"
          >
            <div
              className="bg-[var(--white,white)] border border-[var(--line,#E2D9F3)] group-hover:border-purple-400/70 border-solid content-stretch flex flex-col items-start overflow-clip relative rounded-[22px] h-full bg-gradient-to-b from-white to-[#FAF8FF] shadow-[0_14px_34px_-8px_rgba(47,10,90,0.14),0_4px_12px_-4px_rgba(109,40,217,0.08)] group-hover:shadow-[0_26px_52px_-12px_rgba(47,10,90,0.25)] transition-shadow duration-300 w-full"
              data-node-id="70:85"
              data-name="Group card / Ayurvedic Magic"
            >
            <div className="content-stretch flex h-[112px] items-center justify-between overflow-clip px-[28px] py-[22px] relative shrink-0 w-full" data-node-id="I70:85;58:120" style={{ backgroundImage: "linear-gradient(169.179763119109deg, rgb(237, 233, 254) 7.0711%, rgb(245, 242, 250) 77.782%)" }} data-name="Band">
              <p className="[word-break:break-word] absolute font-['Poppins:SemiBold'] leading-[normal] left-[440px] not-italic text-[150px] text-[rgba(26,8,54,0.06)] top-[-30px] whitespace-nowrap" data-node-id="I70:85;58:121">
                A
              </p>
              <div className="bg-white border border-[var(--line,#E2D9F3)] content-stretch flex flex-col items-center justify-center overflow-clip relative rounded-[16px] shrink-0 size-[64px] shadow-xs" data-node-id="I70:85;58:122" data-name="Logo tile">
                <img src="/assets/logos/ayurvedic-magic.png" alt="Ayurvedic Magic" className="w-full h-full object-cover" />
              </div>
              <div className="bg-[var(--white,white)] border border-[rgba(109,40,217,0.35)] border-solid content-stretch flex gap-[6px] items-center overflow-clip px-[12px] py-[5px] relative rounded-[100px] shrink-0" data-node-id="I70:85;58:124" data-name="Status pill">
                <div className="relative shrink-0 size-[7px]" data-node-id="I70:85;58:125" data-name="dot">
                  <div className="w-full h-full rounded-full bg-[var(--green,#6D28D9)]" />
                </div>
                <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[normal] not-italic relative shrink-0 text-[12px] text-[color:var(--green-dark,#4C1D95)] whitespace-nowrap" data-node-id="I70:85;58:126">
                  Wellness Brand
                </p>
              </div>
            </div>
            <div className="content-stretch flex flex-col gap-[14px] items-start overflow-clip pb-[28px] pt-[26px] px-[28px] relative shrink-0 w-full" data-node-id="I70:85;58:127" data-name="Body">
              <div className="[word-break:break-word] content-stretch flex flex-col gap-[3px] items-start leading-[normal] not-italic overflow-clip relative shrink-0 w-full" data-node-id="I70:85;58:128" data-name="Frame">
                <p className="font-['Poppins:SemiBold'] relative shrink-0 text-[24px] text-[color:var(--navy,#1A0836)] w-full" data-node-id="I70:85;58:129">
                  Ayurvedic Magic
                </p>
                <p className="font-['Inter:Medium'] font-medium relative shrink-0 text-[14px] text-[color:var(--green-dark,#4C1D95)] w-full" data-node-id="I70:85;58:130">
                  Ayurvedic Wellness
                </p>
              </div>
              <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[1.68] min-w-full not-italic relative shrink-0 text-[15px] text-[color:var(--text,#4A4358)] w-[min-content]" data-node-id="I70:85;58:131">
                Ayurvedic Magic is our Ayurvedic wellness brand for men. Its product Man Mane Booster is made as a capsule formula combining classical Ayurvedic ingredients with modern standardized extracts.
              </p>
              <div className="content-stretch flex gap-[10px] items-center overflow-clip pt-[6px] relative shrink-0" data-node-id="I70:85;58:132" data-name="CTA row">
                <p className="[word-break:break-word] font-['Poppins:Medium'] leading-[normal] not-italic relative shrink-0 text-[15px] text-[color:var(--navy,#1A0836)] whitespace-nowrap" data-node-id="I70:85;58:133">
                  Visit Website
                </p>
                <div className="relative shrink-0 size-[18px]" data-node-id="I70:85;58:134" data-name="icon">
                  <svg className="w-full h-full text-[color:var(--green,#6D28D9)]" fill="none" stroke="currentColor" strokeWidth="2.2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14m-7-7l7 7-7 7"/></svg>
                </div>
              </div>
            </div>
            </div>
          </GravityCard>
        </div>
        <div className="content-stretch flex gap-[24px] items-start py-2 relative shrink-0 w-full" data-node-id="70:102" data-name="Group row 2">
          <GravityCard
            maxTilt={7}
            magneticPull={8}
            onClick={() => onNavigate('contact')}
            className="group cursor-pointer shrink-0 w-[588px] self-stretch rounded-[22px]"
          >
            <div
              className="bg-[var(--white,white)] border border-[var(--line,#E2D9F3)] group-hover:border-purple-400/70 border-solid content-stretch flex flex-col items-start overflow-clip relative rounded-[22px] h-full bg-gradient-to-b from-white to-[#FAF8FF] shadow-[0_14px_34px_-8px_rgba(47,10,90,0.14),0_4px_12px_-4px_rgba(109,40,217,0.08)] group-hover:shadow-[0_26px_52px_-12px_rgba(47,10,90,0.25)] transition-shadow duration-300 w-full"
              data-node-id="70:103"
              data-name="Group card / Import and Export"
            >
            <div className="content-stretch flex h-[112px] items-center justify-between overflow-clip px-[28px] py-[22px] relative shrink-0 w-full" data-node-id="I70:103;58:120" style={{ backgroundImage: "linear-gradient(169.179763119109deg, rgb(237, 233, 254) 7.0711%, rgb(245, 242, 250) 77.782%)" }} data-name="Band">
              <p className="[word-break:break-word] absolute font-['Poppins:SemiBold'] leading-[normal] left-[440px] not-italic text-[150px] text-[rgba(26,8,54,0.06)] top-[-30px] whitespace-nowrap" data-node-id="I70:103;58:121">
                IE
              </p>
              <div className="bg-[var(--navy,#1A0836)] content-stretch flex flex-col items-center justify-center overflow-clip relative rounded-[16px] shrink-0 size-[60px]" data-node-id="I70:103;58:122" data-name="Logo tile">
                <p className="[word-break:break-word] font-['Poppins:Medium'] leading-[normal] not-italic relative shrink-0 text-[22px] text-[color:var(--white,white)] whitespace-nowrap" data-node-id="I70:103;58:123">
                  IE
                </p>
              </div>
              <div className="bg-[var(--white,white)] border border-[rgba(109,40,217,0.35)] border-solid content-stretch flex gap-[6px] items-center overflow-clip px-[12px] py-[5px] relative rounded-[100px] shrink-0" data-node-id="I70:103;58:124" data-name="Status pill">
                <div className="relative shrink-0 size-[7px]" data-node-id="I70:103;58:125" data-name="dot">
                  <div className="w-full h-full rounded-full bg-[var(--green,#6D28D9)]" />
                </div>
                <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[normal] not-italic relative shrink-0 text-[12px] text-[color:var(--green-dark,#4C1D95)] whitespace-nowrap" data-node-id="I70:103;58:126">
                  Export to Europe
                </p>
              </div>
            </div>
            <div className="content-stretch flex flex-col gap-[14px] items-start overflow-clip pb-[28px] pt-[26px] px-[28px] relative shrink-0 w-full" data-node-id="I70:103;58:127" data-name="Body">
              <div className="[word-break:break-word] content-stretch flex flex-col gap-[3px] items-start leading-[normal] not-italic overflow-clip relative shrink-0 w-full" data-node-id="I70:103;58:128" data-name="Frame">
                <p className="font-['Poppins:SemiBold'] relative shrink-0 text-[24px] text-[color:var(--navy,#1A0836)] w-full" data-node-id="I70:103;58:129">
                  Import and Export
                </p>
                <p className="font-['Inter:Medium'] font-medium relative shrink-0 text-[14px] text-[color:var(--green-dark,#4C1D95)] w-full" data-node-id="I70:103;58:130">
                  Grocery to Europe
                </p>
              </div>
              <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[1.68] min-w-full not-italic relative shrink-0 text-[15px] text-[color:var(--text,#4A4358)] w-[min-content]" data-node-id="I70:103;58:131">
                Mahi Madan India exports grocery and food products from India to Europe, supplying retailers and distributors with quality products. We also import international brands into India, starting with Xtrakick from Portugal.
              </p>
              <div className="content-stretch flex gap-[10px] items-center overflow-clip pt-[6px] relative shrink-0" data-node-id="I70:103;58:132" data-name="CTA row">
                <p className="[word-break:break-word] font-['Poppins:Medium'] leading-[normal] not-italic relative shrink-0 text-[15px] text-[color:var(--navy,#1A0836)] whitespace-nowrap" data-node-id="I70:103;58:133">
                  Trade Enquiry
                </p>
                <div className="relative shrink-0 size-[18px]" data-node-id="I70:103;58:134" data-name="icon">
                  <svg className="w-full h-full text-[color:var(--green,#6D28D9)]" fill="none" stroke="currentColor" strokeWidth="2.2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14m-7-7l7 7-7 7"/></svg>
                </div>
              </div>
            </div>
            </div>
          </GravityCard>
          <GravityCard
            maxTilt={7}
            magneticPull={8}
            onClick={() => window.open('https://www.youtube.com/results?search_query=Mahi+Records', '_blank', 'noopener,noreferrer')}
            className="group cursor-pointer shrink-0 w-[588px] self-stretch rounded-[22px]"
          >
            <div
              className="bg-[var(--white,white)] border border-[var(--line,#E2D9F3)] group-hover:border-purple-400/70 border-solid content-stretch flex flex-col items-start overflow-clip relative rounded-[22px] h-full bg-gradient-to-b from-white to-[#FAF8FF] shadow-[0_14px_34px_-8px_rgba(47,10,90,0.14),0_4px_12px_-4px_rgba(109,40,217,0.08)] group-hover:shadow-[0_26px_52px_-12px_rgba(47,10,90,0.25)] transition-shadow duration-300 w-full"
              data-node-id="70:120"
              data-name="Group card / Mahi Records"
            >
            <div className="content-stretch flex h-[112px] items-center justify-between overflow-clip px-[28px] py-[22px] relative shrink-0 w-full" data-node-id="I70:120;58:120" style={{ backgroundImage: "linear-gradient(169.179763119109deg, rgb(237, 233, 254) 7.0711%, rgb(245, 242, 250) 77.782%)" }} data-name="Band">
              <p className="[word-break:break-word] absolute font-['Poppins:SemiBold'] leading-[normal] left-[440px] not-italic text-[150px] text-[rgba(26,8,54,0.06)] top-[-30px] whitespace-nowrap" data-node-id="I70:120;58:121">
                M
              </p>
              <div className="bg-white border border-[var(--line,#E2D9F3)] content-stretch flex flex-col items-center justify-center overflow-clip relative rounded-[16px] shrink-0 size-[64px] shadow-xs" data-node-id="I70:120;58:122" data-name="Logo tile">
                <img src="/assets/logos/mahi-records.png" alt="Mahi Records" className="w-full h-full object-cover" />
              </div>
              <div className="bg-[var(--white,white)] border border-[rgba(109,40,217,0.35)] border-solid content-stretch flex gap-[6px] items-center overflow-clip px-[12px] py-[5px] relative rounded-[100px] shrink-0" data-node-id="I70:120;58:124" data-name="Status pill">
                <div className="relative shrink-0 size-[7px]" data-node-id="I70:120;58:125" data-name="dot">
                  <div className="w-full h-full rounded-full bg-[var(--green,#6D28D9)]" />
                </div>
                <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[normal] not-italic relative shrink-0 text-[12px] text-[color:var(--green-dark,#4C1D95)] whitespace-nowrap" data-node-id="I70:120;58:126">
                  Punjabi Music and Film
                </p>
              </div>
            </div>
            <div className="content-stretch flex flex-col gap-[14px] items-start overflow-clip pb-[28px] pt-[26px] px-[28px] relative shrink-0 w-full" data-node-id="I70:120;58:127" data-name="Body">
              <div className="[word-break:break-word] content-stretch flex flex-col gap-[3px] items-start leading-[normal] not-italic overflow-clip relative shrink-0 w-full" data-node-id="I70:120;58:128" data-name="Frame">
                <p className="font-['Poppins:SemiBold'] relative shrink-0 text-[24px] text-[color:var(--navy,#1A0836)] w-full" data-node-id="I70:120;58:129">
                  Mahi Records
                </p>
                <p className="font-['Inter:Medium'] font-medium relative shrink-0 text-[14px] text-[color:var(--green-dark,#4C1D95)] w-full" data-node-id="I70:120;58:130">
                  Music and Film
                </p>
              </div>
              <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[1.68] min-w-full not-italic relative shrink-0 text-[15px] text-[color:var(--text,#4A4358)] w-[min-content]" data-node-id="I70:120;58:131">
                Mahi Records is our music and film company, producing Punjabi music, devotional (dharmik) music and Punjabi movies.
              </p>
              <div className="content-stretch flex gap-[10px] items-center overflow-clip pt-[6px] relative shrink-0" data-node-id="I70:120;58:132" data-name="CTA row">
                <p className="[word-break:break-word] font-['Poppins:Medium'] leading-[normal] not-italic relative shrink-0 text-[15px] text-[color:var(--navy,#1A0836)] whitespace-nowrap" data-node-id="I70:120;58:133">
                  Watch on YouTube
                </p>
                <div className="relative shrink-0 size-[18px]" data-node-id="I70:120;58:134" data-name="icon">
                  <svg className="w-full h-full text-[color:var(--green,#6D28D9)]" fill="none" stroke="currentColor" strokeWidth="2.2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14m-7-7l7 7-7 7"/></svg>
                </div>
              </div>
            </div>
            </div>
          </GravityCard>
        </div>
        <div className="content-stretch flex gap-[24px] items-start py-2 relative shrink-0 w-full" data-node-id="70:137" data-name="Group row 3">
          <GravityCard
            maxTilt={7}
            magneticPull={8}
            onClick={() => window.open('https://thebebostudio.com', '_blank', 'noopener,noreferrer')}
            className="group cursor-pointer shrink-0 w-[588px] self-stretch rounded-[22px]"
          >
            <div
              className="bg-[var(--white,white)] border border-[var(--line,#E2D9F3)] group-hover:border-purple-400/70 border-solid content-stretch flex flex-col items-start overflow-clip relative rounded-[22px] h-full bg-gradient-to-b from-white to-[#FAF8FF] shadow-[0_14px_34px_-8px_rgba(47,10,90,0.14),0_4px_12px_-4px_rgba(109,40,217,0.08)] group-hover:shadow-[0_26px_52px_-12px_rgba(47,10,90,0.25)] transition-shadow duration-300 w-full"
              data-node-id="70:138"
              data-name="Group card / Bebo Studio"
            >
            <div className="content-stretch flex h-[112px] items-center justify-between overflow-clip px-[28px] py-[22px] relative shrink-0 w-full" data-node-id="I70:138;58:120" style={{ backgroundImage: "linear-gradient(169.179763119109deg, rgb(237, 233, 254) 7.0711%, rgb(245, 242, 250) 77.782%)" }} data-name="Band">
              <p className="[word-break:break-word] absolute font-['Poppins:SemiBold'] leading-[normal] left-[440px] not-italic text-[150px] text-[rgba(26,8,54,0.06)] top-[-30px] whitespace-nowrap" data-node-id="I70:138;58:121">
                B
              </p>
              <div className="bg-white border border-[var(--line,#E2D9F3)] content-stretch flex flex-col items-center justify-center overflow-clip relative rounded-[16px] shrink-0 size-[64px] shadow-xs" data-node-id="I70:138;58:122" data-name="Logo tile">
                <img src="/assets/logos/bebo-studio.png" alt="Bebo Studio" className="w-full h-full object-cover" />
              </div>
              <div className="bg-[var(--white,white)] border border-[rgba(109,40,217,0.35)] border-solid content-stretch flex gap-[6px] items-center overflow-clip px-[12px] py-[5px] relative rounded-[100px] shrink-0" data-node-id="I70:138;58:124" data-name="Status pill">
                <div className="relative shrink-0 size-[7px]" data-node-id="I70:138;58:125" data-name="dot">
                  <div className="w-full h-full rounded-full bg-[var(--green,#6D28D9)]" />
                </div>
                <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[normal] not-italic relative shrink-0 text-[12px] text-[color:var(--green-dark,#4C1D95)] whitespace-nowrap" data-node-id="I70:138;58:126">
                  Live Website
                </p>
              </div>
            </div>
            <div className="content-stretch flex flex-col gap-[14px] items-start overflow-clip pb-[28px] pt-[26px] px-[28px] relative shrink-0 w-full" data-node-id="I70:138;58:127" data-name="Body">
              <div className="[word-break:break-word] content-stretch flex flex-col gap-[3px] items-start leading-[normal] not-italic overflow-clip relative shrink-0 w-full" data-node-id="I70:138;58:128" data-name="Frame">
                <p className="font-['Poppins:SemiBold'] relative shrink-0 text-[24px] text-[color:var(--navy,#1A0836)] w-full" data-node-id="I70:138;58:129">
                  Bebo Studio
                </p>
                <p className="font-['Inter:Medium'] font-medium relative shrink-0 text-[14px] text-[color:var(--green-dark,#4C1D95)] w-full" data-node-id="I70:138;58:130">{`Women's Fashion`}</p>
              </div>
              <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[1.68] min-w-full not-italic relative shrink-0 text-[15px] text-[color:var(--text,#4A4358)] w-[min-content]" data-node-id="I70:138;58:131">{`Bebo Studio is our women's fashion brand from Ludhiana, offering elegant ethnic and contemporary wear including suits, lehengas, gowns and dresses for every occasion. Collections include Festive Formals, Wedding Vibes, Ready to Wear and Winter Vogue.`}</p>
              <div className="content-stretch flex gap-[10px] items-center overflow-clip pt-[6px] relative shrink-0" data-node-id="I70:138;58:132" data-name="CTA row">
                <p className="[word-break:break-word] font-['Poppins:Medium'] leading-[normal] not-italic relative shrink-0 text-[15px] text-[color:var(--navy,#1A0836)] whitespace-nowrap" data-node-id="I70:138;58:133">
                  Shop Now
                </p>
                <div className="relative shrink-0 size-[18px]" data-node-id="I70:138;58:134" data-name="icon">
                  <svg className="w-full h-full text-[color:var(--green,#6D28D9)]" fill="none" stroke="currentColor" strokeWidth="2.2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14m-7-7l7 7-7 7"/></svg>
                </div>
              </div>
            </div>
            </div>
          </GravityCard>
          <GravityCard
            maxTilt={7}
            magneticPull={8}
            className="shrink-0 w-[588px] self-stretch rounded-[22px]"
          >
            <div className="bg-[var(--navy,#1A0836)] content-stretch flex flex-col gap-[18px] items-start justify-center overflow-clip p-[36px] relative rounded-[22px] h-full shadow-[0_20px_48px_-12px_rgba(18,7,45,0.45)] w-full" data-node-id="70:155" data-name="Group CTA card">
              <p className="[word-break:break-word] font-['Poppins:SemiBold'] leading-[1.25] min-w-full not-italic relative shrink-0 text-[26px] text-[color:var(--white,white)] w-[min-content]" data-node-id="70:156">
                Trade or brand partnership?
              </p>
              <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[1.6] min-w-full not-italic relative shrink-0 text-[15px] text-[color:var(--tint-2,#EDE9FE)] w-[min-content]" data-node-id="70:157">
                Tell us what you are looking for and our team will get back to you.
              </p>
              <Button onClick={() => onNavigate('contact')} className="bg-[var(--green,#6D28D9)] content-stretch flex gap-[10px] items-center justify-center pl-[26px] pr-[22px] py-[15px] relative rounded-[10px] shrink-0" label="Send an Enquiry" />
            </div>
          </GravityCard>
        </div>
      </div>
          </div>
  );
}
