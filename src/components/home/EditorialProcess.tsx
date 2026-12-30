'use client';
import { useState } from 'react';
import type { Dict } from '@/i18n/en';

type SceneName = 'discover' | 'operations' | 'planning' | 'design' | 'build' | 'testing' | 'delivery';

export function EditorialProcess({ t }: { t: Dict }) {
  const p = t.process;
  const steps: { title: string; body: string; visual: string; scene: SceneName; outcome: string }[] = [
    { title: p.step1Title, body: p.step1Body, visual: p.step1Vis, scene: 'discover', outcome: p.step1Out },
    { title: p.step2Title, body: p.step2Body, visual: p.step2Vis, scene: 'operations', outcome: p.step2Out },
    { title: p.step3Title, body: p.step3Body, visual: p.step3Vis, scene: 'planning', outcome: p.step3Out },
    { title: p.step4Title, body: p.step4Body, visual: p.step4Vis, scene: 'design', outcome: p.step4Out },
    { title: p.step5Title, body: p.step5Body, visual: p.step5Vis, scene: 'build', outcome: p.step5Out },
    { title: p.step6Title, body: p.step6Body, visual: p.step6Vis, scene: 'testing', outcome: p.step6Out },
    { title: p.step7Title, body: p.step7Body, visual: p.step7Vis, scene: 'delivery', outcome: p.step7Out },
  ];
  const [active, setActive] = useState(0);
  const current = steps[active];

  return (
    <section id="process" className="ed-process" aria-labelledby="ed-process-title">
      <div className="ed-wrap">
        <header className="ed-section-head">
          <p className="ed-kicker">{p.kicker.toUpperCase()} <span>/ 05</span></p>
          <div>
            <h2 id="ed-process-title">Clear steps.<br /><em>No black box.</em></h2>
            <p>Know what is happening, what comes next and what you receive at every stage.</p>
          </div>
        </header>
        <div className="ed-process-grid">
          <figure className="ed-process-image">
            <img key={current.scene} src={`/img/scene-${current.scene}.webp`} alt={current.visual} width={1600} height={1200} loading="lazy" decoding="async" />
            <figcaption><span>STEP {String(active + 1).padStart(2, '0')} / 07</span><span>{current.visual}</span></figcaption>
          </figure>
          <div className="ed-process-detail">
            <div className="ed-step-select" role="group" aria-label="Choose a project step">
              {steps.map((step, index) => (
                <button type="button" key={step.title} aria-pressed={active === index} onClick={() => setActive(index)} className={active === index ? 'is-active' : ''}>
                  {String(index + 1).padStart(2, '0')}
                </button>
              ))}
            </div>
            <div className="ed-step-content" aria-live="polite">
              <p className="ed-kicker">STEP {String(active + 1).padStart(2, '0')}</p>
              <h3>{current.title}</h3>
              <p>{current.body}</p>
              <div className="ed-outcome"><span>{p.outcome}</span><b>{current.outcome}</b></div>
            </div>
            <div className="ed-step-controls">
              <button type="button" onClick={() => setActive((active + 6) % 7)} aria-label="Previous step">←</button>
              <button type="button" onClick={() => setActive((active + 1) % 7)} aria-label="Next step">→</button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
