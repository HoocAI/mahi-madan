const imgIcon = "/assets/figma/f4d47b09-f2ea-4b50-9ec9-32e0be05041e.svg";
const imgIcon1 = "/assets/figma/f010cfda-3a42-4929-bc55-9c0b98733eb8.svg";
const imgRing = "/assets/figma/a0d7f887-aa49-4c7f-ba67-e82267e45ee8.svg";
const imgRing1 = "/assets/figma/4c8fa0f4-adec-45ca-8d71-748188c9a616.svg";
const imgRing2 = "/assets/figma/7d110db1-a3cd-4169-a0e9-336fb8603183.svg";
const imgRing3 = "/assets/figma/7d69fb03-008f-4f95-a552-0d47c5c2b697.svg";
const imgRing4 = "/assets/figma/ab12ef7d-2235-4a77-8ba2-e2ca1b905613.svg";
const imgIcon2 = "/assets/figma/aa75e7e3-8b8c-4366-bbad-fb10f42a34da.svg";
const imgIcon3 = "/assets/figma/717a0575-d205-4e08-9824-7125f95a93b8.svg";
const imgIcon4 = "/assets/figma/59ffdd18-8bd6-44c0-b09e-457b82ca58aa.svg";
const imgIcon5 = "/assets/figma/e06f1205-56e6-422e-9ab7-4a4518fa2fb2.svg";
const imgIcon6 = "/assets/figma/746e5671-0b47-4a35-ba30-d9b26b089dd5.svg";
const imgRing5 = "/assets/figma/56e9b521-15d9-41b0-ad97-7359a0e78e7b.svg";
const imgIconMsg = "/assets/figma/f781a5f3-0468-4e1b-9034-e6ae9c53d9f3.svg";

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

export default function WhyUsPage({ onNavigate }: { onNavigate: (page: string) => void }) {
  return (
    <div className="bg-[var(--white,white)] content-stretch flex flex-col items-start relative size-full" data-node-id="73:694" data-name="Why Us">
      
      <div className="content-stretch flex flex-col gap-[18px] items-start overflow-clip px-[120px] py-[88px] relative shrink-0 w-full" data-node-id="73:645" style={{ backgroundImage: "linear-gradient(162.7185020318134deg, rgb(8, 31, 56) 0%, rgb(18, 7, 45) 71.429%)" }} data-name="Page banner">
        <div className="absolute left-[860px] size-[520px] top-[-160px]" data-node-id="73:646" data-name="ring">
          <div className="w-full h-full rounded-full border border-white/15 pointer-events-none" />
        </div>
        <div className="absolute left-[1000px] size-[640px] top-[-60px]" data-node-id="73:647" data-name="ring">
          <div className="w-full h-full rounded-full border border-white/15 pointer-events-none" />
        </div>
        <div className="absolute left-[-120px] size-[320px] top-[120px]" data-node-id="73:648" data-name="ring">
          <div className="w-full h-full rounded-full border border-white/15 pointer-events-none" />
        </div>
        <p className="[word-break:break-word] font-['Poppins:SemiBold'] leading-[1.12] not-italic relative shrink-0 text-[56px] text-[color:var(--white,white)] tracking-[-0.56px] w-[760px]" data-node-id="73:651">
          Why Work With Us
        </p>
        <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[1.6] not-italic relative shrink-0 text-[18px] text-[color:var(--tint-2,#EDE9FE)] w-[680px]" data-node-id="73:652">
          Registered company, genuine imported brand and direct contact.
        </p>
      </div>
      <div className="bg-[var(--tint,#F5F2FA)] content-stretch flex flex-col items-start overflow-clip px-[120px] py-[104px] relative shrink-0 w-full" data-node-id="60:311" data-name="Why Us preview">
        <div className="content-stretch flex gap-[20px] h-[540px] items-start overflow-clip relative shrink-0 w-full" data-node-id="60:319" data-name="Bento">
          <div className="content-stretch flex flex-col h-full items-start justify-between overflow-clip p-[36px] relative rounded-[26px] shadow-[0px_10px_30px_0px_rgba(26,8,54,0.1)] shrink-0 w-[440px]" data-node-id="60:320" style={{ backgroundImage: "linear-gradient(129.17365797044422deg, rgb(18, 7, 45) 7.0711%, rgb(47, 10, 90) 77.782%)" }} data-name="Why / Registered">
            <div className="absolute left-[36px] size-[300px] top-[36px]" data-node-id="60:321" data-name="ring">
              <div className="w-full h-full rounded-full border border-white/15 pointer-events-none" />
            </div>
            <div className="absolute left-[36px] size-[460px] top-[36px]" data-node-id="60:322" data-name="ring">
              <div className="w-full h-full rounded-full border border-white/15 pointer-events-none" />
            </div>
            <div className="bg-[rgba(255,255,255,0.14)] content-stretch flex flex-col items-center justify-center overflow-clip relative rounded-[14px] shrink-0 size-[56px]" data-node-id="60:323" data-name="Icon tile">
              <div className="relative shrink-0 size-[24px]" data-node-id="60:324" data-name="icon">
                <svg className="w-full h-full text-purple-200" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"/></svg>
              </div>
            </div>
            <div className="content-stretch flex flex-col gap-[12px] items-start overflow-clip relative shrink-0 w-full" data-node-id="60:327" data-name="Frame">
              <p className="[word-break:break-word] font-['Poppins:SemiBold'] leading-[1.15] min-w-full not-italic relative shrink-0 text-[28px] text-[color:var(--white,white)] w-[min-content]" data-node-id="60:328">
                Registered company
              </p>
              <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[1.6] min-w-full not-italic relative shrink-0 text-[16px] text-[rgba(255,255,255,0.8)] w-[min-content]" data-node-id="60:329">
                Incorporated under the Companies Act.
              </p>
              <div className="bg-[rgba(255,255,255,0.12)] border border-[rgba(255,255,255,0.25)] border-solid content-stretch flex items-start overflow-clip px-[14px] py-[9px] relative rounded-[100px] shrink-0" data-node-id="60:330" data-name="Frame">
                <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[normal] not-italic relative shrink-0 text-[13px] text-[color:var(--white,white)] whitespace-nowrap" data-node-id="60:331">
                  CIN U92140PB2019PTC049866
                </p>
              </div>
            </div>
          </div>
          <div className="content-stretch flex flex-[1_0_0] flex-col gap-[20px] h-full items-start min-w-px overflow-clip relative" data-node-id="60:332" data-name="Why / Cards">
            <div className="content-stretch flex flex-[1_0_0] gap-[20px] items-start min-h-px overflow-clip relative w-full" data-node-id="60:333" data-name="Frame">
              <div className="bg-[var(--white,white)] border border-[var(--line,#E2D9F3)] border-solid content-stretch flex flex-[1_0_0] flex-col gap-[14px] h-full items-start min-w-px overflow-clip p-[28px] relative rounded-[22px] bg-gradient-to-b from-white to-[#FAF8FF] shadow-[0_12px_30px_-8px_rgba(47,10,90,0.12),0_4px_12px_-4px_rgba(109,40,217,0.06)] hover:-translate-y-1 hover:shadow-[0_22px_42px_-10px_rgba(47,10,90,0.2)] transition-all duration-300" data-node-id="60:334" data-name="Why / Genuine imported brand">
                <div className="bg-[var(--tint,#F5F2FA)] content-stretch flex flex-col items-center justify-center overflow-clip relative rounded-[14px] shrink-0 size-[48px]" data-node-id="60:335" data-name="Icon tile">
                  <div className="relative shrink-0 size-[24px]" data-node-id="60:336" data-name="icon">
                    <svg className="w-full h-full text-[color:var(--green,#6D28D9)]" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z"/></svg>
                  </div>
                </div>
                <p className="[word-break:break-word] font-['Poppins:Medium'] leading-[normal] min-w-full not-italic relative shrink-0 text-[18px] text-[color:var(--navy,#1A0836)] w-[min-content]" data-node-id="60:339">
                  Genuine imported brand
                </p>
                <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[1.6] min-w-full not-italic relative shrink-0 text-[14px] text-[color:var(--text,#4A4358)] w-[min-content]" data-node-id="60:340">
                  Xtrakick is owned by Kings International, Portugal. We are the importer for India.
                </p>
              </div>
              <div className="bg-[var(--white,white)] border border-[var(--line,#E2D9F3)] border-solid content-stretch flex flex-[1_0_0] flex-col gap-[14px] h-full items-start min-w-px overflow-clip p-[28px] relative rounded-[22px] bg-gradient-to-b from-white to-[#FAF8FF] shadow-[0_12px_30px_-8px_rgba(47,10,90,0.12),0_4px_12px_-4px_rgba(109,40,217,0.06)] hover:-translate-y-1 hover:shadow-[0_22px_42px_-10px_rgba(47,10,90,0.2)] transition-all duration-300" data-node-id="60:341" data-name="Why / Clear product information">
                <div className="bg-[var(--tint,#F5F2FA)] content-stretch flex flex-col items-center justify-center overflow-clip relative rounded-[14px] shrink-0 size-[48px]" data-node-id="60:342" data-name="Icon tile">
                  <div className="relative shrink-0 size-[24px]" data-node-id="60:343" data-name="icon">
                    <svg className="w-full h-full text-[color:var(--green,#6D28D9)]" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/></svg>
                  </div>
                </div>
                <p className="[word-break:break-word] font-['Poppins:Medium'] leading-[normal] min-w-full not-italic relative shrink-0 text-[18px] text-[color:var(--navy,#1A0836)] w-[min-content]" data-node-id="60:346">
                  Clear product information
                </p>
                <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[1.6] min-w-full not-italic relative shrink-0 text-[14px] text-[color:var(--text,#4A4358)] w-[min-content]" data-node-id="60:347">
                  Full ingredients and nutrition details available for every pack.
                </p>
              </div>
            </div>
            <div className="content-stretch flex flex-[1_0_0] gap-[20px] items-start min-h-px overflow-clip relative w-full" data-node-id="60:348" data-name="Frame">
              <div className="bg-[var(--white,white)] border border-[var(--line,#E2D9F3)] border-solid content-stretch flex flex-[1_0_0] flex-col gap-[14px] h-full items-start min-w-px overflow-clip p-[28px] relative rounded-[22px] bg-gradient-to-b from-white to-[#FAF8FF] shadow-[0_12px_30px_-8px_rgba(47,10,90,0.12),0_4px_12px_-4px_rgba(109,40,217,0.06)] hover:-translate-y-1 hover:shadow-[0_22px_42px_-10px_rgba(47,10,90,0.2)] transition-all duration-300" data-node-id="60:349" data-name="Why / Responsible growth">
                <div className="bg-[var(--tint,#F5F2FA)] content-stretch flex flex-col items-center justify-center overflow-clip relative rounded-[14px] shrink-0 size-[48px]" data-node-id="60:350" data-name="Icon tile">
                  <div className="relative shrink-0 size-[24px]" data-node-id="60:351" data-name="icon">
                    <svg className="w-full h-full text-[color:var(--green,#6D28D9)]" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"/></svg>
                  </div>
                </div>
                <p className="[word-break:break-word] font-['Poppins:Medium'] leading-[normal] min-w-full not-italic relative shrink-0 text-[18px] text-[color:var(--navy,#1A0836)] w-[min-content]" data-node-id="60:356">
                  Responsible growth
                </p>
                <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[1.6] min-w-full not-italic relative shrink-0 text-[14px] text-[color:var(--text,#4A4358)] w-[min-content]" data-node-id="60:357">
                  Our upcoming e-waste facility is planned at 5,000 MT per year.
                </p>
              </div>
              <div className="bg-[var(--white,white)] border border-[var(--line,#E2D9F3)] border-solid content-stretch flex flex-[1_0_0] flex-col gap-[14px] h-full items-start min-w-px overflow-clip p-[28px] relative rounded-[22px] bg-gradient-to-b from-white to-[#FAF8FF] shadow-[0_12px_30px_-8px_rgba(47,10,90,0.12),0_4px_12px_-4px_rgba(109,40,217,0.06)] hover:-translate-y-1 hover:shadow-[0_22px_42px_-10px_rgba(47,10,90,0.2)] transition-all duration-300" data-node-id="60:358" data-name="Why / Direct contact">
                <div className="bg-[var(--tint,#F5F2FA)] content-stretch flex flex-col items-center justify-center overflow-clip relative rounded-[14px] shrink-0 size-[48px]" data-node-id="60:359" data-name="Icon tile">
                  <div className="relative shrink-0 size-[24px]" data-node-id="60:360" data-name="icon">
                    <svg className="w-full h-full text-[color:var(--green,#6D28D9)]" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"/></svg>
                  </div>
                </div>
                <p className="[word-break:break-word] font-['Poppins:Medium'] leading-[normal] min-w-full not-italic relative shrink-0 text-[18px] text-[color:var(--navy,#1A0836)] w-[min-content]" data-node-id="60:362">
                  Direct contact
                </p>
                <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[1.6] min-w-full not-italic relative shrink-0 text-[14px] text-[color:var(--text,#4A4358)] w-[min-content]" data-node-id="60:363">
                  You speak to the company directly, no middlemen.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="bg-[var(--tint,#F5F2FA)] content-stretch flex flex-col gap-[36px] items-start overflow-clip px-[120px] py-[104px] relative shrink-0 w-full" data-node-id="60:364" data-name="International Partners">
        <div className="[word-break:break-word] content-stretch flex flex-col gap-[12px] items-start not-italic overflow-clip relative shrink-0" data-node-id="60:365" data-name="Section heading">
          <p className="font-['Poppins:SemiBold'] leading-[1.12] relative shrink-0 text-[42px] text-[color:var(--navy,#1A0836)] tracking-[-0.336px] whitespace-nowrap" data-node-id="60:366">
            Our International Partners
          </p>
          <p className="font-['Inter:Regular'] font-normal leading-[1.6] relative shrink-0 text-[17px] text-[color:var(--text,#4A4358)] w-[620px]" data-node-id="60:367">
            We work with overseas companies to bring genuine global products and services to India.
          </p>
        </div>
        <div className="content-stretch flex gap-[24px] items-start overflow-clip relative shrink-0 w-full" data-node-id="60:368" data-name="Partner cards">
          <div className="bg-[var(--white,white)] border border-[var(--line,#E2D9F3)] border-solid content-stretch flex flex-[1_0_0] gap-[22px] items-start min-w-px overflow-clip p-[30px] relative rounded-[22px] self-stretch" data-node-id="60:369" data-name="Partner / Kings International">
            <div className="bg-[var(--white,white)] border border-[var(--line,#E2D9F3)] border-solid content-stretch flex flex-col items-center justify-center overflow-clip relative rounded-[16px] shrink-0 size-[72px]" data-node-id="60:370" data-name="Logo (placeholder)">
              <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[normal] not-italic relative shrink-0 text-[12px] text-[color:var(--muted,#7B728E)] whitespace-nowrap" data-node-id="60:371">
                Logo
              </p>
            </div>
            <div className="content-stretch flex flex-[1_0_0] flex-col gap-[8px] items-start min-w-px overflow-clip relative" data-node-id="60:372" data-name="Frame">
              <div className="[word-break:break-word] content-stretch flex gap-[12px] items-center leading-[normal] not-italic overflow-clip relative shrink-0 whitespace-nowrap" data-node-id="60:373" data-name="Frame">
                <p className="font-['Poppins:SemiBold'] relative shrink-0 text-[22px] text-[color:var(--navy,#1A0836)]" data-node-id="60:374">
                  Kings International
                </p>
                <p className="font-['Inter:Medium'] font-medium relative shrink-0 text-[14px] text-[color:var(--muted,#7B728E)]" data-node-id="60:375">
                  Portugal
                </p>
              </div>
              <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[1.65] min-w-full not-italic relative shrink-0 text-[15px] text-[color:var(--text,#4A4358)] w-[min-content]" data-node-id="60:376">
                Owner of the Xtrakick energy drink brand. Mahi Madan India is the importer of Xtrakick in India. Led by CMD Romy King.
              </p>
              <div className="bg-[var(--tint-2,#EDE9FE)] content-stretch flex items-center overflow-clip px-[12px] py-[5px] relative rounded-[100px] shrink-0" data-node-id="60:377" data-name="Tag">
                <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[normal] not-italic relative shrink-0 text-[12px] text-[color:var(--green-dark,#4C1D95)] whitespace-nowrap" data-node-id="60:378">
                  Overseas Brand Partner
                </p>
              </div>
            </div>
          </div>
          <div className="bg-[var(--white,white)] border border-[var(--line,#E2D9F3)] border-dashed content-stretch flex flex-[1_0_0] gap-[22px] items-start min-w-px overflow-clip p-[30px] relative rounded-[22px] self-stretch" data-node-id="60:379" data-name="Partner / Work Supply">
            <div className="bg-[var(--tint,#F5F2FA)] border border-[var(--line,#E2D9F3)] border-solid content-stretch flex flex-col items-center justify-center overflow-clip relative rounded-[16px] shrink-0 size-[72px]" data-node-id="60:380" data-name="Logo (placeholder)">
              <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[normal] not-italic relative shrink-0 text-[12px] text-[color:var(--muted,#7B728E)] whitespace-nowrap" data-node-id="60:381">
                Logo
              </p>
            </div>
            <div className="content-stretch flex flex-[1_0_0] flex-col gap-[8px] items-start min-w-px overflow-clip relative" data-node-id="60:382" data-name="Frame">
              <div className="[word-break:break-word] content-stretch flex gap-[12px] items-center leading-[normal] not-italic overflow-clip relative shrink-0 whitespace-nowrap" data-node-id="60:383" data-name="Frame">
                <p className="font-['Poppins:SemiBold'] relative shrink-0 text-[22px] text-[color:var(--navy,#1A0836)]" data-node-id="60:384">
                  Work Supply
                </p>
                <p className="font-['Inter:Medium'] font-medium relative shrink-0 text-[14px] text-[color:var(--muted,#7B728E)]" data-node-id="60:385">
                  Country to be provided
                </p>
              </div>
              <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[1.65] min-w-full not-italic relative shrink-0 text-[15px] text-[color:var(--muted,#7B728E)] w-[min-content]" data-node-id="60:386">
                Company description and what it supplies or does: to be provided.
              </p>
              <div className="bg-[var(--tint-2,#EDE9FE)] content-stretch flex items-center overflow-clip px-[12px] py-[5px] relative rounded-[100px] shrink-0" data-node-id="60:387" data-name="Tag">
                <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[normal] not-italic relative shrink-0 text-[12px] text-[color:var(--green-dark,#4C1D95)] whitespace-nowrap" data-node-id="60:388">
                  Overseas Partner
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
          </div>
  );
}
