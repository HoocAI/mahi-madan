import React, { useEffect, useRef, useState } from 'react';

interface HeroGravityCardsProps {
  heroRef: React.RefObject<HTMLDivElement | null>;
  onNavigate: (page: string) => void;
}

interface CardBody {
  id: 'xtrakick' | 'ewaste' | 'group';
  x: number;
  y: number;
  vx: number;
  vy: number;
  rot: number;
  vRot: number;
  w: number;
  h: number;
  pinnedByUser: boolean;
  settled: boolean;
}

const PushPin: React.FC<{ light?: boolean }> = ({ light = false }) => (
  <div className="absolute -top-3 left-1/2 -translate-x-1/2 z-40 pointer-events-none flex flex-col items-center animate-page-enter">
    {/* Glossy 3D Pin Head */}
    <div
      className={`size-[18px] rounded-full border shadow-[0_6px_12px_rgba(7,5,27,0.55),inset_0_2px_3px_rgba(255,255,255,0.8)] ${
        light
          ? 'bg-gradient-to-br from-[#D8B4FE] via-[#9333EA] to-[#4C1D95] border-white/80'
          : 'bg-gradient-to-br from-[#C084FC] via-[#7C3AED] to-[#3B0764] border-white/75'
      }`}
    />
    {/* Tiny Pin Needle Shadow */}
    <div className="w-[3px] h-[5px] -mt-0.5 rounded-b-full bg-[#1A0836]/70 shadow-sm" />
  </div>
);

export const HeroGravityCards: React.FC<HeroGravityCardsProps> = ({ heroRef, onNavigate }) => {
  const [gravityActive, setGravityActive] = useState(false);
  const [draggingId, setDraggingId] = useState<string | null>(null);
  const [zOrder, setZOrder] = useState<CardBody['id'][]>(['xtrakick', 'group', 'ewaste']);
  const [, setTick] = useState(0);

  const xtrakickElRef = useRef<HTMLDivElement>(null);
  const ewasteElRef = useRef<HTMLDivElement>(null);
  const groupElRef = useRef<HTMLDivElement>(null);

  const bodiesRef = useRef<CardBody[]>([]);
  const dragInfoRef = useRef<{
    id: string;
    offsetX: number;
    offsetY: number;
    startX: number;
    startY: number;
    moved: boolean;
  } | null>(null);

  // Initialize card positions aligned to the right-side Hero slot
  useEffect(() => {
    const heroEl = heroRef.current;
    const heroWidth = heroEl ? heroEl.clientWidth : 1440;
    const rightOriginX = Math.max(740, Math.min(heroWidth - 560, heroWidth * 0.54));

    bodiesRef.current = [
      {
        id: 'xtrakick',
        x: rightOriginX - 8,
        y: 100,
        vx: 0,
        vy: 0,
        rot: 2,
        vRot: 0,
        w: 350,
        h: 235,
        pinnedByUser: false,
        settled: false,
      },
      {
        id: 'ewaste',
        x: rightOriginX + 188,
        y: 280,
        vx: 0,
        vy: 0,
        rot: -2,
        vRot: 0,
        w: 336,
        h: 220,
        pinnedByUser: false,
        settled: false,
      },
      {
        id: 'group',
        x: rightOriginX + 18,
        y: 470,
        vx: 0,
        vy: 0,
        rot: 1.5,
        vRot: 0,
        w: 332,
        h: 175,
        pinnedByUser: false,
        settled: false,
      },
    ];
    setTick((t) => t + 1);

    // Trigger gravity after 3 seconds
    const timer = window.setTimeout(() => {
      // Measure actual DOM heights before falling
      const refMap = {
        xtrakick: xtrakickElRef.current,
        ewaste: ewasteElRef.current,
        group: groupElRef.current,
      };
      bodiesRef.current.forEach((b, idx) => {
        const el = refMap[b.id];
        if (el) {
          b.w = el.offsetWidth || b.w;
          b.h = el.offsetHeight || b.h;
        }
        if (!b.pinnedByUser) {
          // Gentle vertical fall onto the right side of the Stats card (never drifting over headline)
          b.vx = idx === 0 ? -0.35 : idx === 1 ? 0.35 : 0.1;
          b.vRot = idx === 0 ? -0.15 : idx === 1 ? 0.15 : -0.1;
        }
      });
      setGravityActive(true);
    }, 3000);

    return () => window.clearTimeout(timer);
  }, [heroRef]);

  // Physics loop once gravity is active
  useEffect(() => {
    if (!gravityActive) return;

    let rafId: number;
    const GRAVITY = 0.55;
    const BOUNCE = 0.38;
    const FRICTION = 0.85;

    const step = () => {
      const heroEl = heroRef.current;
      const maxW = heroEl ? heroEl.clientWidth : 1440;
      const statsTop = 672; // Top edge of the bigger Stats tile
      const minFallX = Math.max(660, maxW * 0.48); // Keep auto-fall off the left headline text

      let needsUpdate = false;

      bodiesRef.current.forEach((b) => {
        if (dragInfoRef.current?.id === b.id || b.pinnedByUser || b.settled) {
          return;
        }

        needsUpdate = true;
        b.vy += GRAVITY;
        b.x += b.vx;
        b.y += b.vy;
        b.rot = Math.max(-8, Math.min(8, b.rot + b.vRot));

        // Keep auto-falling cards in the right zone so headline stays readable
        if (b.x < minFallX) {
          b.x = minFallX;
          b.vx = Math.abs(b.vx) * BOUNCE;
        } else if (b.x + b.w > maxW - 24) {
          b.x = maxW - 24 - b.w;
          b.vx = -Math.abs(b.vx) * BOUNCE;
        }

        // Land cleanly on top of the Stats card ledge
        if (b.y + b.h >= statsTop) {
          b.y = statsTop - b.h;
          if (Math.abs(b.vy) > 2.2) {
            b.vy = -b.vy * BOUNCE;
            b.vx *= FRICTION;
            b.vRot *= 0.5;
          } else {
            b.vy = 0;
            b.vx *= 0.78;
            b.vRot *= 0.6;
            if (Math.abs(b.vx) < 0.15) {
              b.vx = 0;
              b.vRot = 0;
              b.settled = true;
            }
          }
        }
      });

      if (needsUpdate) {
        setTick((t) => t + 1);
      }
      rafId = requestAnimationFrame(step);
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [gravityActive, heroRef]);

  // Global pointer move & up listeners for smooth dragging anywhere on the Hero purple background
  useEffect(() => {
    const handlePointerMove = (e: PointerEvent) => {
      const info = dragInfoRef.current;
      const heroEl = heroRef.current;
      if (!info || !heroEl) return;

      const rect = heroEl.getBoundingClientRect();
      const body = bodiesRef.current.find((b) => b.id === info.id);
      if (!body) return;

      const dist = Math.hypot(e.clientX - info.startX, e.clientY - info.startY);
      if (dist > 5) {
        info.moved = true;
      }

      const nextX = e.clientX - rect.left - info.offsetX;
      const nextY = e.clientY - rect.top - info.offsetY;

      body.x = Math.max(8, Math.min(rect.width - body.w - 8, nextX));
      body.y = Math.max(8, Math.min(rect.height - body.h - 12, nextY));
      body.vx = 0;
      body.vy = 0;
      body.vRot = 0;
      setTick((t) => t + 1);
    };

    const handlePointerUp = () => {
      const info = dragInfoRef.current;
      if (!info) return;

      const body = bodiesRef.current.find((b) => b.id === info.id);
      if (body && !info.moved) {
        if (body.id === 'xtrakick') onNavigate('xtrakick');
        else if (body.id === 'ewaste') onNavigate('businesses');
        else if (body.id === 'group') onNavigate('group');
      }

      dragInfoRef.current = null;
      setDraggingId(null);
    };

    window.addEventListener('pointermove', handlePointerMove);
    window.addEventListener('pointerup', handlePointerUp);
    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerup', handlePointerUp);
    };
  }, [heroRef, onNavigate]);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>, id: CardBody['id']) => {
    const heroEl = heroRef.current;
    if (!heroEl) return;
    const body = bodiesRef.current.find((b) => b.id === id);
    if (!body) return;

    e.preventDefault();
    const rect = heroEl.getBoundingClientRect();
    const pointerXInHero = e.clientX - rect.left;
    const pointerYInHero = e.clientY - rect.top;

    // Pin card where user places it once dragged, and bring it to the front layer
    body.pinnedByUser = true;
    body.settled = true;
    setZOrder((prev) => [...prev.filter((item) => item !== id), id]);

    dragInfoRef.current = {
      id,
      offsetX: pointerXInHero - body.x,
      offsetY: pointerYInHero - body.y,
      startX: e.clientX,
      startY: e.clientY,
      moved: false,
    };
    setDraggingId(id);
  };

  const getBody = (id: CardBody['id']) => bodiesRef.current.find((b) => b.id === id);
  const xtrakick = getBody('xtrakick');
  const ewaste = getBody('ewaste');
  const group = getBody('group');

  if (!xtrakick || !ewaste || !group) return null;

  const getZIndex = (id: CardBody['id']) => {
    if (draggingId === id) return 50;
    return 30 + Math.max(0, zOrder.indexOf(id));
  };

  return (
    <>
      {/* Float / Xtrakick */}
      <div
        ref={xtrakickElRef}
        onPointerDown={(e) => handlePointerDown(e, 'xtrakick')}
        style={{
          zIndex: getZIndex('xtrakick'),
          transform: `translate3d(${xtrakick.x}px, ${xtrakick.y}px, 0) rotate(${draggingId === 'xtrakick' ? 0 : xtrakick.rot}deg) scale(${draggingId === 'xtrakick' ? 1.04 : 1})`,
        }}
        className={`hidden lg:block absolute left-0 top-0 select-none touch-none ${
          draggingId === 'xtrakick' ? 'cursor-grabbing' : 'cursor-grab'
        }`}
      >
        <div className={`relative bg-[var(--white,white)] flex flex-col gap-[14px] items-start pb-[24px] pt-[22px] px-[24px] rounded-[22px] shadow-[0_24px_60px_-10px_rgba(7,5,27,0.5)] border border-white/60 w-[350px] ${!gravityActive && !xtrakick.pinnedByUser ? 'animate-float-slow' : ''}`}>
          {xtrakick.pinnedByUser && draggingId !== 'xtrakick' && <PushPin />}
          <div className="flex items-center justify-end w-full">
            <div className="bg-[var(--tint-2,#EDE9FE)] px-[12px] py-[5px] rounded-[100px]">
              <p className="font-['Inter:Medium'] font-medium text-[12px] text-[color:var(--green-dark,#4C1D95)] whitespace-nowrap">
                Import and Distribution
              </p>
            </div>
          </div>
          <p className="font-['Poppins:SemiBold'] text-[21px] text-[color:var(--navy,#1A0836)] w-full">
            Xtrakick Energy Drink
          </p>
          <p className="font-['Inter:Regular'] text-[14px] text-[color:var(--text,#4A4358)] w-full">
            250 ml can · Made in Europe
          </p>
          <div className="flex flex-wrap gap-[8px] w-full">
            {['Vitamin B6', 'Vitamin B12', 'Suitable for vegans'].map((chip) => (
              <div key={chip} className="bg-[var(--tint,#F5F2FA)] px-[11px] py-[5px] rounded-[100px]">
                <p className="font-['Inter:Medium'] font-medium text-[12px] text-[color:var(--navy,#1A0836)] whitespace-nowrap">
                  {chip}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Float / E-waste (Glassmorphism) */}
      <div
        ref={ewasteElRef}
        onPointerDown={(e) => handlePointerDown(e, 'ewaste')}
        style={{
          zIndex: getZIndex('ewaste'),
          transform: `translate3d(${ewaste.x}px, ${ewaste.y}px, 0) rotate(${draggingId === 'ewaste' ? 0 : ewaste.rot}deg) scale(${draggingId === 'ewaste' ? 1.04 : 1})`,
        }}
        className={`hidden lg:block absolute left-0 top-0 select-none touch-none ${
          draggingId === 'ewaste' ? 'cursor-grabbing' : 'cursor-grab'
        }`}
      >
        <div
          className={`relative backdrop-blur-2xl backdrop-saturate-150 bg-gradient-to-br from-white/[0.18] via-white/[0.09] to-white/[0.04] border border-white/35 flex flex-col gap-[12px] items-start pb-[26px] pt-[24px] px-[26px] rounded-[22px] shadow-[0_24px_60px_-10px_rgba(7,5,27,0.45),inset_0_1px_1px_0_rgba(255,255,255,0.45)] w-[336px] ${!gravityActive && !ewaste.pinnedByUser ? 'animate-float-delayed' : ''}`}
        >
          {ewaste.pinnedByUser && draggingId !== 'ewaste' && <PushPin light />}
          <div className="bg-[var(--warn-bg,#fff6e0)] border border-[var(--warn-line,#f0d9a0)] px-[12px] py-[5px] rounded-[100px]">
            <p className="font-['Inter:Medium'] font-medium text-[12px] text-[color:var(--warn-text,#7a5200)] whitespace-nowrap">
              Upcoming Project
            </p>
          </div>
          <p className="font-['Poppins:SemiBold'] text-[21px] text-white w-full">
            E-Waste Recycling
          </p>
          <p className="font-['Poppins:SemiBold'] text-[46px] text-[color:var(--green-light,#C084FC)] tracking-[-0.46px] leading-none whitespace-nowrap">
            5,000 MT
          </p>
          <p className="font-['Inter:Regular'] text-[14px] text-[rgba(255,255,255,0.75)] w-full">
            proposed capacity per year
          </p>
        </div>
      </div>

      {/* Float / Group */}
      <div
        ref={groupElRef}
        onPointerDown={(e) => handlePointerDown(e, 'group')}
        style={{
          zIndex: getZIndex('group'),
          transform: `translate3d(${group.x}px, ${group.y}px, 0) rotate(${draggingId === 'group' ? 0 : group.rot}deg) scale(${draggingId === 'group' ? 1.04 : 1})`,
        }}
        className={`hidden lg:block absolute left-0 top-0 select-none touch-none ${
          draggingId === 'group' ? 'cursor-grabbing' : 'cursor-grab'
        }`}
      >
        <div className={`relative bg-[var(--white,white)] flex flex-col gap-[14px] items-start pb-[24px] pt-[22px] px-[24px] rounded-[22px] shadow-[0_24px_60px_-10px_rgba(7,5,27,0.5)] border border-white/60 w-[332px] ${!gravityActive && !group.pinnedByUser ? 'animate-float-slow' : ''}`}>
          {group.pinnedByUser && draggingId !== 'group' && <PushPin />}
          <p className="font-['Poppins:Medium'] text-[16px] text-[color:var(--navy,#1A0836)] w-full">
            Group businesses
          </p>
          <div className="flex flex-wrap gap-[8px] w-full">
            {[
              { name: 'Vaanipath', dark: true },
              { name: 'Ayurvedic Magic', dark: false },
              { name: 'Import and Export', dark: true },
              { name: 'Mahi Records', dark: false },
              { name: 'Bebo Studio', dark: true },
            ].map((b) => (
              <div
                key={b.name}
                className={`px-[12px] py-[6px] rounded-[100px] ${
                  b.dark ? 'bg-[var(--navy,#1A0836)] text-white' : 'bg-[var(--tint,#F5F2FA)] text-[color:var(--navy,#1A0836)]'
                }`}
              >
                <p className="font-['Inter:Medium'] font-medium text-[12px] whitespace-nowrap">
                  {b.name}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
};
