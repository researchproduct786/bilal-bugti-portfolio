'use client';

import { useEffect, useRef, useState } from 'react';

const SECTIONS = ['.ed-hero', '.ed-private', '.ed-pillars', '.ed-agents', '.ed-lab', '.ed-process', '.ed-about'];
const ICONS = ['👋', '💬', '🛠️', '🤖', '🚀', '🗺️', '🤝'];
const WORLD: Record<string, string> = {
  en: 'Working with businesses worldwide', ar: 'أعمل مع شركات حول العالم', es: 'Trabajo con empresas de todo el mundo',
  de: 'Für Unternehmen weltweit', fr: 'Au service d’entreprises du monde entier', zh: '服务全球企业',
};

/** A small robot that crosses the screen as the visitor scrolls. Decorative only. */
export function RobotGuide() {
  const bot = useRef<HTMLDivElement>(null);
  const [step, setStep] = useState(0);
  const [lang, setLang] = useState('en');

  useEffect(() => {
    setLang(window.location.pathname.split('/')[1] || 'en');
    const onScroll = () => {
      let i = 0;
      SECTIONS.forEach((s, n) => {
        const el = document.querySelector(s);
        if (el && el.getBoundingClientRect().top < window.innerHeight * 0.55) i = n;
      });
      setStep(i);
      if (bot.current && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        const p = window.scrollY / Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
        const x = ((1 - Math.cos(p * Math.PI * 6)) / 2) * (window.innerWidth - 88);
        bot.current.style.transform = `translateX(${x}px) rotate(${Math.sin(p * 40) * 6}deg)`;
      }
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <p className="rg-world">🌍 {WORLD[lang] ?? WORLD.en}</p>
      <div ref={bot} className="rg" aria-hidden="true">
        <span className="rg-say" key={step}>{ICONS[step]}</span>
        <svg viewBox="0 0 100 110" width="64" height="70">
          <path d="M50 20V8" stroke="#ffb627" strokeWidth="4" /><circle cx="50" cy="8" r="6" fill="#ff6f7d" />
          <rect x="16" y="18" width="68" height="46" rx="20" fill="#5ef2c0" /><rect x="24" y="27" width="52" height="28" rx="13" fill="#101411" />
          <g className="rg-eyes" fill="#fff"><circle cx="39" cy="41" r="5" /><circle cx="61" cy="41" r="5" /></g>
          <rect x="28" y="66" width="44" height="30" rx="14" fill="#f4efe4" /><circle cx="50" cy="80" r="6" fill="#ffb627" />
          <circle cx="37" cy="101" r="8" fill="#ffb627" /><circle cx="63" cy="101" r="8" fill="#ffb627" />
        </svg>
      </div>
    </>
  );
}
