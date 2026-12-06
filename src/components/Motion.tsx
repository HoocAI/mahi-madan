import React, { useEffect, useRef, useState } from 'react';

interface RevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number; // in ms
  direction?: 'up' | 'down' | 'left' | 'right' | 'none';
}

export const Reveal: React.FC<RevealProps> = ({
  children,
  className = '',
  delay = 0,
  direction = 'up',
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.unobserve(el);
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const translateMap = {
    up: 'translate-y-7',
    down: '-translate-y-7',
    left: 'translate-x-7',
    right: '-translate-x-7',
    none: '',
  };

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
        visible
          ? 'opacity-100 translate-x-0 translate-y-0 blur-0'
          : `opacity-0 ${translateMap[direction]} blur-[2px]`
      } ${className}`}
    >
      {children}
    </div>
  );
};

interface AnimatedCounterProps {
  end: number;
  suffix?: string;
  duration?: number;
  formatComma?: boolean;
}

export const AnimatedCounter: React.FC<AnimatedCounterProps> = ({
  end,
  suffix = '',
  duration = 1400,
  formatComma = true,
}) => {
  const ref = useRef<HTMLSpanElement>(null);
  const [value, setValue] = useState(0);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started) {
          setStarted(true);
          observer.unobserve(el);
        }
      },
      { threshold: 0.3 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [started]);

  useEffect(() => {
    if (!started) return;
    let startTime: number | null = null;
    let frameId: number;

    const step = (ts: number) => {
      if (!startTime) startTime = ts;
      const progress = Math.min((ts - startTime) / duration, 1);
      // Ease out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(Math.round(eased * end));
      if (progress < 1) {
        frameId = requestAnimationFrame(step);
      }
    };

    frameId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frameId);
  }, [started, end, duration]);

  const formatted = formatComma ? value.toLocaleString('en-US') : String(value);

  return (
    <span ref={ref}>
      {formatted}
      {suffix}
    </span>
  );
};

interface GravityCardProps {
  children: React.ReactNode;
  className?: string;
  baseRotate?: number;
  maxTilt?: number;
  magneticPull?: number;
  glare?: boolean;
  onClick?: () => void;
}

export const GravityCard: React.FC<GravityCardProps> = ({
  children,
  className = '',
  baseRotate = 0,
  maxTilt = 10,
  magneticPull = 12,
  glare = true,
  onClick,
}) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const [transform, setTransform] = useState(
    `perspective(900px) rotateX(0deg) rotateY(0deg) rotateZ(${baseRotate}deg) translate3d(0px, 0px, 0px) scale(1)`
  );
  const [glarePos, setGlarePos] = useState({ x: 50, y: 50, opacity: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width; // 0..1
    const ny = (e.clientY - rect.top) / rect.height; // 0..1
    const dx = nx - 0.5; // -0.5..0.5
    const dy = ny - 0.5;

    const tiltX = -dy * maxTilt * 2;
    const tiltY = dx * maxTilt * 2;
    const pullX = dx * magneticPull * 2;
    const pullY = dy * magneticPull * 2;

    setTransform(
      `perspective(900px) rotateX(${tiltX.toFixed(2)}deg) rotateY(${tiltY.toFixed(2)}deg) rotateZ(${(baseRotate * 0.35).toFixed(2)}deg) translate3d(${pullX.toFixed(1)}px, ${(pullY - 6).toFixed(1)}px, 18px) scale(1.03)`
    );
    setGlarePos({ x: nx * 100, y: ny * 100, opacity: 1 });
  };

  const handleMouseLeave = () => {
    setTransform(
      `perspective(900px) rotateX(0deg) rotateY(0deg) rotateZ(${baseRotate}deg) translate3d(0px, 0px, 0px) scale(1)`
    );
    setGlarePos((prev) => ({ ...prev, opacity: 0 }));
  };

  return (
    <div
      ref={cardRef}
      onClick={onClick}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transform,
        transition: 'transform 420ms cubic-bezier(0.22, 1, 0.36, 1)',
        transformStyle: 'preserve-3d',
      }}
      className={`relative will-change-transform ${className}`}
    >
      {children}
      {glare && (
        <div
          className="pointer-events-none absolute inset-0 rounded-[22px] transition-opacity duration-300"
          style={{
            opacity: glarePos.opacity,
            background: `radial-gradient(circle at ${glarePos.x}% ${glarePos.y}%, rgba(192,132,252,0.22) 0%, rgba(255,255,255,0.06) 38%, transparent 70%)`,
          }}
        />
      )}
    </div>
  );
};
