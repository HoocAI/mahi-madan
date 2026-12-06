const imgIcon = "/assets/figma/79322486-fdf2-47bb-9368-2b9c2747f777.svg";
const imgIcon1 = "/assets/figma/41865dc6-25c7-45a2-9d67-f606c8a81dc6.svg";
const imgRing = "/assets/figma/5b26c8ae-42ca-42d5-b8e2-66afb5009999.svg";
const imgRing1 = "/assets/figma/ab1fe525-da0a-4d9f-b9ed-be6d870242b2.svg";
const imgRing2 = "/assets/figma/b98d4171-1d24-47ff-b6eb-572e042db44b.svg";
const imgIconImage = "/assets/figma/da36d337-4607-4e64-b9e1-d323bbcc0310.svg";
const imgIconBox = "/assets/figma/8e6441d4-3439-4616-b8c2-53ad9ed82846.svg";
const imgIconFlask = "/assets/figma/bef67979-20fd-4e41-b2ad-cdc0e2ed1a42.svg";
const imgIconAlert = "/assets/figma/58adde33-d240-4af1-8b92-92f938ffe0c8.svg";
const imgRing3 = "/assets/figma/f34770f3-51cc-4218-a169-b50deb1a9933.svg";
const imgIconMsg = "/assets/figma/975891c2-7b5f-436a-a9ee-b258b73a6d94.svg";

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

type NutritionRowProps = {
  className?: string;
  nutrient?: string;
  per100Ml?: string;
  reference?: string;
};

function NutritionRow({ className = "", nutrient = "Nutrient", per100Ml = "0 g", reference = "44%" }: NutritionRowProps) {
  return (
    <div className={`flex items-center gap-4 py-3 border-b border-[var(--line,#E2D9F3)] text-[15px] ${className}`}>
      <p className="flex-1 font-['Inter:Medium'] font-medium text-[color:var(--navy,#1A0836)]">
        {nutrient}
      </p>
      <p className="w-[120px] text-right font-['Inter:Regular'] text-[color:var(--text,#4A4358)]">
        {per100Ml}
      </p>
      <p className="w-[100px] text-right font-['Inter:Medium'] font-medium text-[color:var(--green,#6D28D9)]">
        {reference}
      </p>
    </div>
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

export default function XtrakickPage({ onNavigate }: { onNavigate: (page: string) => void }) {
  return (
    <div className="bg-[var(--white,white)] content-stretch flex flex-col items-start relative size-full" data-node-id="73:556" data-name="Xtrakick">
      
      <div className="content-stretch flex flex-col gap-[18px] items-start overflow-clip px-[120px] py-[88px] relative shrink-0 w-full" data-node-id="73:507" style={{ backgroundImage: "linear-gradient(161.32665168276628deg, rgb(8, 31, 56) 0%, rgb(18, 7, 45) 71.429%)" }} data-name="Page banner">
        <div className="absolute left-[860px] size-[520px] top-[-160px]" data-node-id="73:508" data-name="ring">
          <div className="w-full h-full rounded-full border border-white/15 pointer-events-none" />
        </div>
        <div className="absolute left-[1000px] size-[640px] top-[-60px]" data-node-id="73:509" data-name="ring">
          <div className="w-full h-full rounded-full border border-white/15 pointer-events-none" />
        </div>
        <div className="absolute left-[-120px] size-[320px] top-[120px]" data-node-id="73:510" data-name="ring">
          <div className="w-full h-full rounded-full border border-white/15 pointer-events-none" />
        </div>
        <p className="[word-break:break-word] font-['Poppins:SemiBold'] leading-[1.12] not-italic relative shrink-0 text-[56px] text-[color:var(--white,white)] tracking-[-0.56px] w-[760px]" data-node-id="73:513">
          Xtrakick Energy Drink
        </p>
        <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[1.6] not-italic relative shrink-0 text-[18px] text-[color:var(--tint-2,#EDE9FE)] w-[680px]" data-node-id="73:514">
          Imported from Kings International, Portugal. Distributed in India by Mahi Madan India.
        </p>
      </div>
      <div className="bg-[var(--white,white)] content-stretch flex flex-col gap-[48px] items-start overflow-clip px-[120px] py-[104px] relative shrink-0 w-full" data-node-id="68:44" data-name="Xtrakick Product Facts">
        <div className="content-stretch flex gap-[24px] items-start py-2 relative shrink-0 w-full" data-node-id="68:48" data-name="Product / Row 1">
          <div className="bg-gradient-to-br from-[#07051B] via-[#12072D] to-[#2F0A5A] border border-purple-500/30 content-stretch flex flex-col gap-[16px] items-center justify-center overflow-clip p-[32px] relative rounded-[22px] self-stretch shrink-0 w-[360px] shadow-xl" data-node-id="68:49" data-name="Product image">
            <div className="relative flex items-center justify-center py-4">
              <div className="absolute w-44 h-44 bg-purple-500/30 rounded-full blur-2xl" />
              <img src="/assets/logos/xtrakick-can.png" alt="Xtrakick Energy Drink 250 ml Can" className="relative z-10 h-[290px] w-auto object-contain drop-shadow-[0_18px_32px_rgba(0,0,0,0.5)]" />
            </div>
            <div className="bg-white/10 border border-white/20 px-4 py-1.5 rounded-full">
              <p className="font-['Inter:Medium'] text-[13px] text-purple-200 whitespace-nowrap">
                250 ml Can · Made in Europe
              </p>
            </div>
          </div>
          <div className="bg-[var(--white,white)] border border-[var(--line,#E2D9F3)] border-solid content-stretch flex flex-[1_0_0] flex-col gap-[8px] items-start min-w-px overflow-clip pb-[18px] pt-[32px] px-[32px] relative rounded-[22px] bg-gradient-to-b from-white to-[#FAF8FF] shadow-[0_12px_30px_-8px_rgba(47,10,90,0.12),0_4px_12px_-4px_rgba(109,40,217,0.06)] hover:-translate-y-1 hover:shadow-[0_22px_42px_-10px_rgba(47,10,90,0.2)] transition-all duration-300" data-node-id="68:57" data-name="Product facts card">
            <div className="content-stretch flex gap-[14px] items-center overflow-clip relative shrink-0 w-full" data-node-id="68:58" data-name="Card header">
              <div className="bg-[var(--tint-2,#EDE9FE)] content-stretch flex flex-col items-center justify-center overflow-clip relative rounded-[12px] shrink-0 size-[44px]" data-node-id="68:59" data-name="Icon tile">
                <div className="relative shrink-0 size-[22px]" data-node-id="68:60" data-name="icon/box">
                  <svg className="w-full h-full text-[color:var(--green,#6D28D9)]" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"/></svg>
                </div>
              </div>
              <p className="[word-break:break-word] font-['Poppins:Medium'] leading-[normal] not-italic relative shrink-0 text-[20px] text-[color:var(--navy,#1A0836)] whitespace-nowrap" data-node-id="68:64">
                Product facts
              </p>
            </div>
            <SpecRow className="[word-break:break-word] border-[var(--line,#E2D9F3)] border-b border-solid content-stretch flex font-['Inter:Medium'] font-medium gap-[24px] items-start leading-[1.5] not-italic py-[14px] relative shrink-0 w-full" label="Pack" value="250 ml can" />
            <SpecRow className="[word-break:break-word] border-[var(--line,#E2D9F3)] border-b border-solid content-stretch flex font-['Inter:Medium'] font-medium gap-[24px] items-start leading-[1.5] not-italic py-[14px] relative shrink-0 w-full" label="Origin" value="Made in Europe. Brand owner: Kings International, Portugal" />
            <SpecRow className="[word-break:break-word] border-[var(--line,#E2D9F3)] border-b border-solid content-stretch flex font-['Inter:Medium'] font-medium gap-[24px] items-start leading-[1.5] not-italic py-[14px] relative shrink-0 w-full" label="Type" value="Energy drink, pasteurized, suitable for vegans" />
            <SpecRow className="[word-break:break-word] border-[var(--line,#E2D9F3)] border-b border-solid content-stretch flex font-['Inter:Medium'] font-medium gap-[24px] items-start leading-[1.5] not-italic py-[14px] relative shrink-0 w-full" label="Enriched with" value="Vitamin B6 and Vitamin B12" />
            <SpecRow className="[word-break:break-word] border-[var(--line,#E2D9F3)] border-b border-solid content-stretch flex font-['Inter:Medium'] font-medium gap-[24px] items-start leading-[1.5] not-italic py-[14px] relative shrink-0 w-full" label="Caffeine" value="32 mg per 100 ml" />
            <SpecRow className="[word-break:break-word] border-[var(--line,#E2D9F3)] border-b border-solid content-stretch flex font-['Inter:Medium'] font-medium gap-[24px] items-start leading-[1.5] not-italic py-[14px] relative shrink-0 w-full" label="Barcode" value="5940763738008" />
          </div>
        </div>
        <div className="content-stretch flex gap-[24px] items-start py-2 relative shrink-0 w-full" data-node-id="68:83" data-name="Product / Row 2">
          <div className="bg-[var(--white,white)] border border-[var(--line,#E2D9F3)] border-solid content-stretch flex flex-col gap-[4px] items-start overflow-clip pb-[20px] pt-[32px] px-[32px] relative rounded-[22px] bg-gradient-to-b from-white to-[#FAF8FF] shadow-[0_12px_30px_-8px_rgba(47,10,90,0.12),0_4px_12px_-4px_rgba(109,40,217,0.06)] hover:-translate-y-1 hover:shadow-[0_22px_42px_-10px_rgba(47,10,90,0.2)] transition-all duration-300 shrink-0 w-[588px]" data-node-id="68:84" data-name="Nutrition card">
            <div className="content-stretch flex gap-[14px] items-center overflow-clip relative shrink-0 w-full" data-node-id="68:85" data-name="Card header">
              <div className="bg-[var(--tint-2,#EDE9FE)] content-stretch flex flex-col items-center justify-center overflow-clip relative rounded-[12px] shrink-0 size-[44px]" data-node-id="68:86" data-name="Icon tile">
                <div className="relative shrink-0 size-[22px]" data-node-id="68:87" data-name="icon/flask">
                  <svg className="w-full h-full text-[color:var(--green,#6D28D9)]" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z"/></svg>
                </div>
              </div>
              <p className="[word-break:break-word] font-['Poppins:Medium'] leading-[normal] not-italic relative shrink-0 text-[20px] text-[color:var(--navy,#1A0836)] whitespace-nowrap" data-node-id="68:91">
                Nutrition per 100 ml
              </p>
            </div>
            <div className="[word-break:break-word] content-stretch flex font-['Inter:Semi_Bold'] font-semibold gap-[16px] items-center leading-[normal] not-italic overflow-clip pb-[8px] pt-[14px] relative shrink-0 text-[12px] text-[color:var(--muted,#7B728E)] w-full" data-node-id="68:92" data-name="Table header">
              <p className="flex-[1_0_0] min-w-px relative tracking-[0.72px]" data-node-id="68:93">
                NUTRIENT
              </p>
              <p className="relative shrink-0 text-right tracking-[0.72px] w-[120px]" data-node-id="68:94">
                PER 100 ML
              </p>
              <p className="relative shrink-0 text-right tracking-[0.48px] w-[100px]" data-node-id="68:95">
                % REFERENCE
              </p>
            </div>
            <NutritionRow className="[word-break:break-word] border-[var(--line,#E2D9F3)] border-b border-solid content-stretch flex gap-[16px] items-center leading-[normal] not-italic py-[12px] relative shrink-0 text-[15px] w-full" nutrient="Energy" per100Ml="197 kJ / 46 kcal" reference="" />
            <NutritionRow className="[word-break:break-word] border-[var(--line,#E2D9F3)] border-b border-solid content-stretch flex gap-[16px] items-center leading-[normal] not-italic py-[12px] relative shrink-0 text-[15px] w-full" nutrient="Fat" reference="" />
            <NutritionRow className="[word-break:break-word] border-[var(--line,#E2D9F3)] border-b border-solid content-stretch flex gap-[16px] items-center leading-[normal] not-italic py-[12px] relative shrink-0 text-[15px] w-full" nutrient="Carbohydrate (all sugars)" per100Ml="10.8 g" reference="" />
            <NutritionRow className="[word-break:break-word] border-[var(--line,#E2D9F3)] border-b border-solid content-stretch flex gap-[16px] items-center leading-[normal] not-italic py-[12px] relative shrink-0 text-[15px] w-full" nutrient="Protein" per100Ml="0.35 g" reference="" />
            <NutritionRow className="[word-break:break-word] border-[var(--line,#E2D9F3)] border-b border-solid content-stretch flex gap-[16px] items-center leading-[normal] not-italic py-[12px] relative shrink-0 text-[15px] w-full" nutrient="Salt" per100Ml="0.14 g" reference="" />
            <NutritionRow className="[word-break:break-word] border-[var(--line,#E2D9F3)] border-b border-solid content-stretch flex gap-[16px] items-center leading-[normal] not-italic py-[12px] relative shrink-0 text-[15px] w-full" nutrient="Niacin" per100Ml="7.0 mg" />
            <NutritionRow className="[word-break:break-word] border-[var(--line,#E2D9F3)] border-b border-solid content-stretch flex gap-[16px] items-center leading-[normal] not-italic py-[12px] relative shrink-0 text-[15px] w-full" nutrient="Pantothenic acid" per100Ml="2.0 mg" reference="35%" />
            <NutritionRow className="[word-break:break-word] border-[var(--line,#E2D9F3)] border-b border-solid content-stretch flex gap-[16px] items-center leading-[normal] not-italic py-[12px] relative shrink-0 text-[15px] w-full" nutrient="Vitamin B6" per100Ml="1.4 mg" reference="100%" />
            <NutritionRow className="[word-break:break-word] border-[var(--line,#E2D9F3)] border-b border-solid content-stretch flex gap-[16px] items-center leading-[normal] not-italic py-[12px] relative shrink-0 text-[15px] w-full" nutrient="Vitamin B12" per100Ml="0.5 mcg" reference="20%" />
          </div>
          <div className="content-stretch flex flex-[1_0_0] flex-col gap-[24px] items-start min-w-px overflow-clip relative self-stretch" data-node-id="68:132" data-name="Ingredients and notice">
            <div className="bg-[var(--white,white)] border border-[var(--line,#E2D9F3)] border-solid content-stretch flex flex-[1_0_0] flex-col items-start justify-between min-h-px overflow-clip p-[32px] relative rounded-[22px] bg-gradient-to-b from-white to-[#FAF8FF] shadow-[0_12px_30px_-8px_rgba(47,10,90,0.12),0_4px_12px_-4px_rgba(109,40,217,0.06)] hover:-translate-y-1 hover:shadow-[0_22px_42px_-10px_rgba(47,10,90,0.2)] transition-all duration-300 w-full" data-node-id="68:133" data-name="Ingredients card">
              <div className="content-stretch flex gap-[14px] items-center overflow-clip relative shrink-0 w-full" data-node-id="68:134" data-name="Card header">
                <div className="bg-[var(--tint-2,#EDE9FE)] content-stretch flex flex-col items-center justify-center overflow-clip relative rounded-[12px] shrink-0 size-[44px]" data-node-id="68:135" data-name="Icon tile">
                  <div className="relative shrink-0 size-[22px]" data-node-id="68:136" data-name="icon/box">
                    <svg className="w-full h-full text-[color:var(--green,#6D28D9)]" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"/></svg>
                  </div>
                </div>
                <p className="[word-break:break-word] font-['Poppins:Medium'] leading-[normal] not-italic relative shrink-0 text-[20px] text-[color:var(--navy,#1A0836)] whitespace-nowrap" data-node-id="68:140">
                  Ingredients
                </p>
              </div>
              <div className="content-start flex flex-wrap gap-[10px] items-start overflow-clip relative shrink-0 w-full" data-node-id="68:141" data-name="Ingredient chips">
                <div className="bg-[var(--tint,#F5F2FA)] border border-[var(--line,#E2D9F3)] border-solid content-stretch flex items-start overflow-clip px-[14px] py-[8px] relative rounded-[100px] shrink-0" data-node-id="68:142" data-name="Chip">
                  <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[normal] not-italic relative shrink-0 text-[14px] text-[color:var(--navy,#1A0836)] whitespace-nowrap" data-node-id="68:143">
                    Water
                  </p>
                </div>
                <div className="bg-[var(--tint,#F5F2FA)] border border-[var(--line,#E2D9F3)] border-solid content-stretch flex items-start overflow-clip px-[14px] py-[8px] relative rounded-[100px] shrink-0" data-node-id="68:144" data-name="Chip">
                  <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[normal] not-italic relative shrink-0 text-[14px] text-[color:var(--navy,#1A0836)] whitespace-nowrap" data-node-id="68:145">
                    Sugar
                  </p>
                </div>
                <div className="bg-[var(--tint,#F5F2FA)] border border-[var(--line,#E2D9F3)] border-solid content-stretch flex items-start overflow-clip px-[14px] py-[8px] relative rounded-[100px] shrink-0" data-node-id="68:146" data-name="Chip">
                  <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[normal] not-italic relative shrink-0 text-[14px] text-[color:var(--navy,#1A0836)] whitespace-nowrap" data-node-id="68:147">
                    Citric acid
                  </p>
                </div>
                <div className="bg-[var(--tint,#F5F2FA)] border border-[var(--line,#E2D9F3)] border-solid content-stretch flex items-start overflow-clip px-[14px] py-[8px] relative rounded-[100px] shrink-0" data-node-id="68:148" data-name="Chip">
                  <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[normal] not-italic relative shrink-0 text-[14px] text-[color:var(--navy,#1A0836)] whitespace-nowrap" data-node-id="68:149">
                    Sodium citrates (acidity regulator)
                  </p>
                </div>
                <div className="bg-[var(--tint,#F5F2FA)] border border-[var(--line,#E2D9F3)] border-solid content-stretch flex items-start overflow-clip px-[14px] py-[8px] relative rounded-[100px] shrink-0" data-node-id="68:150" data-name="Chip">
                  <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[normal] not-italic relative shrink-0 text-[14px] text-[color:var(--navy,#1A0836)] whitespace-nowrap" data-node-id="68:151">
                    Flavouring
                  </p>
                </div>
                <div className="bg-[var(--tint,#F5F2FA)] border border-[var(--line,#E2D9F3)] border-solid content-stretch flex items-start overflow-clip px-[14px] py-[8px] relative rounded-[100px] shrink-0" data-node-id="68:152" data-name="Chip">
                  <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[normal] not-italic relative shrink-0 text-[14px] text-[color:var(--navy,#1A0836)] whitespace-nowrap" data-node-id="68:153">
                    Caffeine
                  </p>
                </div>
                <div className="bg-[var(--tint,#F5F2FA)] border border-[var(--line,#E2D9F3)] border-solid content-stretch flex items-start overflow-clip px-[14px] py-[8px] relative rounded-[100px] shrink-0" data-node-id="68:154" data-name="Chip">
                  <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[normal] not-italic relative shrink-0 text-[14px] text-[color:var(--navy,#1A0836)] whitespace-nowrap" data-node-id="68:155">
                    Vitamin B6
                  </p>
                </div>
                <div className="bg-[var(--tint,#F5F2FA)] border border-[var(--line,#E2D9F3)] border-solid content-stretch flex items-start overflow-clip px-[14px] py-[8px] relative rounded-[100px] shrink-0" data-node-id="68:156" data-name="Chip">
                  <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[normal] not-italic relative shrink-0 text-[14px] text-[color:var(--navy,#1A0836)] whitespace-nowrap" data-node-id="68:157">
                    Vitamin B12
                  </p>
                </div>
              </div>
              <div className="[word-break:break-word] content-stretch flex gap-[14px] items-start not-italic overflow-clip relative shrink-0 w-full" data-node-id="70:41" data-name="Quick stats">
                <div className="bg-[var(--tint,#F5F2FA)] content-stretch flex flex-[1_0_0] flex-col gap-[2px] items-start min-w-px overflow-clip px-[20px] py-[18px] relative rounded-[16px]" data-node-id="70:42" data-name="Stat">
                  <p className="font-['Poppins:SemiBold'] leading-[normal] relative shrink-0 text-[26px] text-[color:var(--green,#6D28D9)] tracking-[-0.13px] whitespace-nowrap" data-node-id="70:43">
                    32 mg
                  </p>
                  <p className="font-['Inter:Regular'] font-normal leading-[1.4] min-w-full relative shrink-0 text-[13px] text-[color:var(--text,#4A4358)] w-[min-content]" data-node-id="70:44">
                    Caffeine per 100 ml
                  </p>
                </div>
                <div className="bg-[var(--tint,#F5F2FA)] content-stretch flex flex-[1_0_0] flex-col gap-[2px] items-start min-w-px overflow-clip px-[20px] py-[18px] relative rounded-[16px]" data-node-id="70:45" data-name="Stat">
                  <p className="font-['Poppins:SemiBold'] leading-[normal] relative shrink-0 text-[26px] text-[color:var(--green,#6D28D9)] tracking-[-0.13px] whitespace-nowrap" data-node-id="70:46">
                    46 kcal
                  </p>
                  <p className="font-['Inter:Regular'] font-normal leading-[1.4] min-w-full relative shrink-0 text-[13px] text-[color:var(--text,#4A4358)] w-[min-content]" data-node-id="70:47">
                    Energy per 100 ml
                  </p>
                </div>
                <div className="bg-[var(--tint,#F5F2FA)] content-stretch flex flex-[1_0_0] flex-col gap-[2px] items-start min-w-px overflow-clip px-[20px] py-[18px] relative rounded-[16px]" data-node-id="70:48" data-name="Stat">
                  <p className="font-['Poppins:SemiBold'] leading-[normal] relative shrink-0 text-[26px] text-[color:var(--green,#6D28D9)] tracking-[-0.13px] whitespace-nowrap" data-node-id="70:49">
                    250 ml
                  </p>
                  <p className="font-['Inter:Regular'] font-normal leading-[1.4] min-w-full relative shrink-0 text-[13px] text-[color:var(--text,#4A4358)] w-[min-content]" data-node-id="70:50">
                    Can size
                  </p>
                </div>
              </div>
            </div>
            <div className="bg-[var(--warn-bg,#fff6e0)] border border-[var(--warn-line,#f0d9a0)] border-solid content-stretch flex gap-[14px] items-start overflow-clip pl-[22px] pr-[24px] py-[20px] relative rounded-[16px] shrink-0 w-full" data-node-id="68:158" data-name="Mandatory notice">
              <div className="relative shrink-0 size-[22px]" data-node-id="68:159" data-name="icon/alert">
                <svg className="w-full h-full text-[#7A5200]" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"/></svg>
              </div>
              <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Medium'] font-medium leading-[0] min-w-px not-italic relative text-[15px] text-[color:var(--warn-text,#7a5200)]" data-node-id="68:163">
                <span className="font-['Inter:Semi_Bold'] font-semibold leading-[1.5]">High caffeine content.</span>
                <span className="leading-[1.5]">{` Not recommended for children, pregnant or breastfeeding women.`}</span>
              </p>
            </div>
          </div>
        </div>
      </div>
          </div>
  );
}
