const imgIcon = "/assets/figma/77bdd5aa-9611-4e48-b418-a540e990a605.svg";
const imgIcon1 = "/assets/figma/2f36b4b6-68de-4883-baea-74cb168af7a6.svg";
const imgRing = "/assets/figma/250c29d4-b84f-4fd8-88e0-cab5fcbc0c8e.svg";
const imgRing1 = "/assets/figma/185b1d57-2e4d-4d89-9743-1ddc617fac5e.svg";
const imgRing2 = "/assets/figma/986251ef-4ffa-49dd-8388-388d5a83834c.svg";
const imgIconBuilding = "/assets/figma/9c1063d9-f0f3-4a95-a477-a563d47c40f2.svg";
const imgRing3 = "/assets/figma/8508ed49-c706-44f4-8bba-4559d54792a6.svg";
const imgIconMsg = "/assets/figma/23bbb367-7b01-47d8-9dd8-ffaa217b94f0.svg";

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

type SpecRowProps = {
  className?: string;
  label?: string;
  value?: string;
};

function SpecRow({ className = "", label = "Field", value = "Value" }: SpecRowProps) {
  return (
    <div className={`flex flex-col sm:flex-row gap-2 sm:gap-6 py-3.5 border-b border-[var(--line,#E2D9F3)] text-[15px] font-['Inter:Medium'] font-medium ${className}`}>
      <p className="w-full sm:w-[180px] shrink-0 text-[14px] text-[color:var(--muted,#7B728E)]">
        {label}
      </p>
      <p className="flex-1 text-[color:var(--navy,#1A0836)]">
        {value}
      </p>
    </div>
  );
}

export default function AboutPage({ onNavigate }: { onNavigate: (page: string) => void }) {
  return (
    <div className="bg-[var(--white,white)] content-stretch flex flex-col items-start relative size-full" data-node-id="73:418" data-name="About">
      
      <div className="content-stretch flex flex-col gap-[18px] items-start overflow-clip px-[120px] py-[88px] relative shrink-0 w-full" data-node-id="73:369" style={{ backgroundImage: "linear-gradient(162.7185020318134deg, rgb(8, 31, 56) 0%, rgb(18, 7, 45) 71.429%)" }} data-name="Page banner">
        <div className="absolute left-[860px] size-[520px] top-[-160px]" data-node-id="73:370" data-name="ring">
          <div className="w-full h-full rounded-full border border-white/15 pointer-events-none" />
        </div>
        <div className="absolute left-[1000px] size-[640px] top-[-60px]" data-node-id="73:371" data-name="ring">
          <div className="w-full h-full rounded-full border border-white/15 pointer-events-none" />
        </div>
        <div className="absolute left-[-120px] size-[320px] top-[120px]" data-node-id="73:372" data-name="ring">
          <div className="w-full h-full rounded-full border border-white/15 pointer-events-none" />
        </div>
        <p className="[word-break:break-word] font-['Poppins:SemiBold'] leading-[1.12] not-italic relative shrink-0 text-[56px] text-[color:var(--white,white)] tracking-[-0.56px] w-[760px]" data-node-id="73:375">
          About Us
        </p>
        <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[1.6] not-italic relative shrink-0 text-[18px] text-[color:var(--tint-2,#EDE9FE)] w-[680px]" data-node-id="73:376">
          Who we are, where we are based and the people behind the company.
        </p>
      </div>
      <div className="bg-[var(--white,white)] content-stretch flex flex-col items-start overflow-clip px-[120px] py-[104px] relative shrink-0 w-full" data-node-id="68:2" data-name="About">
        <div className="content-stretch flex gap-[64px] items-start overflow-clip relative shrink-0 w-full" data-node-id="68:3" data-name="About / Content">
          <div className="content-stretch flex flex-col gap-[20px] items-start overflow-clip relative shrink-0 w-[600px]" data-node-id="68:4" data-name="About / Text">
            <p className="[word-break:break-word] font-['Poppins:SemiBold'] leading-[1.12] not-italic relative shrink-0 text-[42px] text-[color:var(--navy,#1A0836)] tracking-[-0.336px] w-full" data-node-id="68:5">
              About the Company
            </p>
            <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[1.65] not-italic relative shrink-0 text-[17px] text-[color:var(--text,#4A4358)] w-full" data-node-id="68:6">
              Mahi Madan India Private Limited is a company based in Ludhiana, Punjab. The company was earlier known as Mahi Madan Films Private Limited and was renamed in August 2024 to reflect its wider business focus.
            </p>
            <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[1.65] not-italic relative shrink-0 text-[17px] text-[color:var(--text,#4A4358)] w-full" data-node-id="68:7">
              Today the company imports and distributes international consumer brands in India, starting with the Xtrakick energy drink from Europe, and is working on an integrated e-waste collection, dismantling and recycling facility.
            </p>
            <div className="bg-[var(--tint,#F5F2FA)] border border-[var(--line,#E2D9F3)] border-solid content-stretch flex gap-[18px] items-center overflow-clip pl-[24px] pr-[26px] py-[22px] relative rounded-[16px] shrink-0 w-full" data-node-id="68:8" data-name="Approach callout">
              <div className="flex flex-row items-center self-stretch" data-node-id="68:9">
                <div className="bg-[var(--green,#6D28D9)] h-full relative rounded-[2px] shrink-0 w-[4px]" data-name="Accent bar" />
              </div>
              <p className="[word-break:break-word] flex-[1_0_0] font-['Poppins:Medium'] leading-[1.5] min-w-px not-italic relative text-[18px] text-[color:var(--navy,#1A0836)]" data-node-id="68:10">
                Our approach is simple: genuine products, clear paperwork and long-term partnerships.
              </p>
            </div>
            <div className="bg-[var(--navy,#1A0836)] content-stretch flex gap-[16px] items-center overflow-clip pl-[24px] pr-[28px] py-[22px] relative rounded-[22px] shrink-0 w-full" data-node-id="68:38" data-name="Director card">
              <div className="bg-[var(--green,#6D28D9)] content-stretch flex flex-col items-center justify-center overflow-clip relative rounded-[100px] shrink-0 size-[56px]" data-node-id="68:39" data-name="Avatar (initials)">
                <p className="[word-break:break-word] font-['Poppins:SemiBold'] leading-[normal] not-italic relative shrink-0 text-[18px] text-[color:var(--white,white)] whitespace-nowrap" data-node-id="68:40">
                  HM
                </p>
              </div>
              <div className="[word-break:break-word] content-stretch flex flex-col gap-[4px] items-start leading-[normal] not-italic overflow-clip relative shrink-0 whitespace-nowrap" data-node-id="68:41" data-name="Director text">
                <p className="font-['Inter:Semi_Bold'] font-semibold relative shrink-0 text-[12px] text-[color:var(--green-light,#C084FC)] tracking-[0.96px]" data-node-id="68:42">
                  DIRECTOR
                </p>
                <p className="font-['Poppins:SemiBold'] relative shrink-0 text-[22px] text-[color:var(--white,white)]" data-node-id="68:43">
                  Harneet Singh Madan
                </p>
              </div>
            </div>
          </div>
          <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-w-px overflow-clip relative" data-node-id="68:11" data-name="About / Cards">
            <div className="bg-[var(--white,white)] border border-[var(--line,#E2D9F3)] border-solid content-stretch flex flex-col gap-[8px] items-start overflow-clip pb-[18px] pt-[32px] px-[32px] relative rounded-[22px] bg-gradient-to-b from-white to-[#FAF8FF] shadow-[0_12px_30px_-8px_rgba(47,10,90,0.12),0_4px_12px_-4px_rgba(109,40,217,0.06)] hover:-translate-y-1 hover:shadow-[0_22px_42px_-10px_rgba(47,10,90,0.2)] transition-all duration-300 shrink-0 w-full" data-node-id="68:12" data-name="Company details card">
              <div className="content-stretch flex gap-[14px] items-center overflow-clip relative shrink-0 w-full" data-node-id="68:13" data-name="Card header">
                <div className="bg-[var(--tint-2,#EDE9FE)] content-stretch flex flex-col items-center justify-center overflow-clip relative rounded-[12px] shrink-0 size-[44px]" data-node-id="68:14" data-name="Icon tile">
                  <div className="relative shrink-0 size-[22px]" data-node-id="68:15" data-name="icon/building">
                    <svg className="w-full h-full text-[color:var(--green,#6D28D9)]" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"/></svg>
                  </div>
                </div>
                <p className="[word-break:break-word] font-['Poppins:Medium'] leading-[normal] not-italic relative shrink-0 text-[20px] text-[color:var(--navy,#1A0836)] whitespace-nowrap" data-node-id="68:19">
                  Company details
                </p>
              </div>
              <SpecRow className="[word-break:break-word] border-[var(--line,#E2D9F3)] border-b border-solid content-stretch flex font-['Inter:Medium'] font-medium gap-[24px] items-start leading-[1.5] not-italic py-[14px] relative shrink-0 w-full" label="Company name" value="Mahi Madan India Private Limited" />
              <SpecRow className="[word-break:break-word] border-[var(--line,#E2D9F3)] border-b border-solid content-stretch flex font-['Inter:Medium'] font-medium gap-[24px] items-start leading-[1.5] not-italic py-[14px] relative shrink-0 w-full" label="Former name" value="Mahi Madan Films Private Limited (name changed 1 August 2024)" />
              <SpecRow className="[word-break:break-word] border-[var(--line,#E2D9F3)] border-b border-solid content-stretch flex font-['Inter:Medium'] font-medium gap-[24px] items-start leading-[1.5] not-italic py-[14px] relative shrink-0 w-full" label="CIN" value="U92140PB2019PTC049866" />
              <SpecRow className="[word-break:break-word] border-[var(--line,#E2D9F3)] border-b border-solid content-stretch flex font-['Inter:Medium'] font-medium gap-[24px] items-start leading-[1.5] not-italic py-[14px] relative shrink-0 w-full" label="Registered office" value="ST 6, Juzar Nagar, Ludhiana - 141003, Punjab, India" />
              <SpecRow className="[word-break:break-word] border-[var(--line,#E2D9F3)] border-b border-solid content-stretch flex font-['Inter:Medium'] font-medium gap-[24px] items-start leading-[1.5] not-italic py-[14px] relative shrink-0 w-full" label="Director" value="Harneet Singh Madan" />
              <SpecRow className="[word-break:break-word] border-[var(--line,#E2D9F3)] border-b border-solid content-stretch flex font-['Inter:Medium'] font-medium gap-[24px] items-start leading-[1.5] not-italic py-[14px] relative shrink-0 w-full" label="Incorporated" value="2019 (as per CIN)" />
            </div>
          </div>
        </div>
      </div>
          </div>
  );
}
