'use client';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { useL } from '@/i18n/client';

/** Compact mobile contact strip; WhatsApp has its own always-visible floating control. */
export function MobileBar({ label, closeLabel }: { label: string; closeLabel: string }) {
  const L = useL();
  const [show, setShow] = useState(false);
  const [closed, setClosed] = useState(false);
  useEffect(() => {
    const on = () => setShow(window.scrollY > 420);
    on();
    window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);
  if (closed) return null;
  return (
    <div className={`mbar ${show ? 'on' : ''}`} role="complementary" aria-label="Quick contact">
      <Link className="mbar-a" href={L('/contact')}>{label} <span aria-hidden="true">→</span></Link>
      <button className="mbar-x" aria-label={closeLabel} onClick={() => setClosed(true)}>×</button>
    </div>
  );
}
