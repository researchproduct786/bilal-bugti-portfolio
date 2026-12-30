import Link from 'next/link';
import type { Dict } from '@/i18n/en';
import type { SiteContent, ContentProject } from '@/i18n/content/types';
import { ProjectVisual } from '@/components/visuals/ProjectVisual';
import { Btn } from '@/components/site/Btn';
import { EditorialProcess } from './EditorialProcess';

type Props = { t: Dict; c: SiteContent; L: (path: string) => string };

export function EditorialHome({ t, c, L }: Props) {
  const shop = c.projects.find((p) => p.visual === 'store') ?? c.projects[0];
  const app = c.projects.find((p) => p.visual === 'app') ?? c.projects[1];
  const assistant = c.projects.find((p) => p.visual === 'assistant') ?? c.projects[2];
  const demos = [shop, app, assistant].filter(Boolean) as ContentProject[];

  return (
    <div className="editorial-home">
      <section className="ed-hero" aria-labelledby="ed-hero-title">
        <div className="ed-wrap ed-hero-grid">
          <div className="ed-hero-copy">
            <p className="ed-eyebrow"><span className="ed-pulse" /> {t.meta.role} <i>·</i> {t.meta.discipline}</p>
            <h1 id="ed-hero-title" className="ed-title">
              <span>Make your</span>
              <span>business</span>
              <em>work better.</em>
            </h1>
            <p className="ed-hero-lede">
              I design and build the digital products, apps and connected systems that help businesses attract customers and run smarter.
            </p>
            <div className="ed-hero-actions">
              <Btn href={L('/contact')}>Discuss a project</Btn>
              <Link className="ed-text-link" href="#work">See selected work <span aria-hidden="true">↘</span></Link>
            </div>
            <p className="ed-capability-line">WEB & COMMERCE <b>·</b> MOBILE APPS <b>·</b> AI & AUTOMATION</p>
          </div>

          <figure className="ed-portrait">
            <img
              src="/img/portrait-bilal.webp"
              alt="Portrait of Bilal Bugti"
              width={1024}
              height={1024}
              fetchPriority="high"
              decoding="async"
            />
            <figcaption><span>Bilal Bugti</span><span>Independent digital partner</span></figcaption>
          </figure>
        </div>
        <div className="ed-hero-foot ed-wrap">
          <span>01 / DIGITAL, BUILT AROUND BUSINESS</span>
          <a href="#work">SCROLL TO EXPLORE <span aria-hidden="true">↓</span></a>
        </div>
      </section>

      <section id="work" className="ed-private" aria-labelledby="ed-private-title">
        <div className="ed-wrap">
          <header className="ed-section-head ed-private-head">
            <p className="ed-kicker">SELECTED CLIENT WORK <span> / 02</span></p>
            <div>
              <h2 id="ed-private-title">Real problems.<br /><em>Thoughtful systems.</em></h2>
              <p>Some client work stays private. These recreated visuals protect the client while showing the thinking and systems behind the work.</p>
            </div>
          </header>

          <article className="ed-case ed-case-fish">
            <div className="ed-case-visual"><FisheryVisual /></div>
            <div className="ed-case-copy">
              <p className="ed-case-label">PRIVATE CLIENT WORK <span>·</span> RECREATED VISUAL</p>
              <h3>One inbox.<br /><em>Every order.</em></h3>
              <p>A multichannel order system for a fishery business. It brought conversations from WhatsApp, Instagram, TikTok and Facebook into one workflow, handled order discussions, identified genuine buying intent and routed confirmed orders to the seller.</p>
              <ul className="ed-tags"><li>Social commerce</li><li>Order automation</li><li>Workflow design</li></ul>
            </div>
          </article>

          <article className="ed-case ed-case-clinic">
            <div className="ed-case-copy">
              <p className="ed-case-label">PRIVATE CLIENT WORK <span>·</span> RECREATED VISUAL</p>
              <h3>A better first<br /><em>conversation.</em></h3>
              <p>A voice agent built for a clinic. The visual is an anonymized recreation with sample dialogue — no clinic identity, patient details or private records are shown.</p>
              <ul className="ed-tags"><li>Voice AI</li><li>Conversational systems</li><li>Healthcare workflow</li></ul>
            </div>
            <div className="ed-case-visual"><ClinicVisual /></div>
          </article>
          <p className="ed-private-note">More private builds can be discussed directly. Client confidentiality comes first.</p>
        </div>
      </section>

      <section id="services" className="ed-pillars" aria-labelledby="ed-pillars-title">
        <div className="ed-wrap">
          <header className="ed-section-head">
            <p className="ed-kicker">WHAT I BUILD <span>/ 03</span></p>
            <div>
              <h2 id="ed-pillars-title">Three ways to<br /><em>move forward.</em></h2>
              <p>One connected practice — from the first customer touchpoint to the systems that keep work moving.</p>
            </div>
          </header>

          <div className="ed-pillar-grid">
            <Pillar number="01" title="Attract" statement="Give people a reason to choose you." detail="Websites, Shopify stores, brand experiences and campaigns designed to turn attention into action." project={shop} href={L('/services/digital-product-development')} linkLabel="Explore digital products" />
            <Pillar number="02" title="Build" statement="Turn the idea into something useful." detail="Mobile apps, custom software and digital products shaped around the people who use them." project={app} href={L('/services/digital-product-development')} linkLabel="Explore apps & products" />
            <Pillar number="03" title="Connect" statement="Make the moving parts work together." detail="AI assistants, automation, CRM and business systems that reduce handoffs and repeated work." project={assistant} href={L('/services/ai-business-systems')} linkLabel="Explore connected systems" />
          </div>
        </div>
      </section>

      <section className="ed-lab" aria-labelledby="ed-lab-title">
        <div className="ed-wrap">
          <header className="ed-lab-head">
            <div>
              <p className="ed-kicker">THE BUILD LAB <span>/ 04</span></p>
              <h2 id="ed-lab-title">Ideas you can<br /><em>click through.</em></h2>
            </div>
            <div>
              <p>Selected concept demonstrations — built to show the interface, interaction and product thinking, not to pose as client case studies.</p>
              <Link className="ed-text-link ed-dark-link" href={L('/work')}>Explore all demonstrations <span aria-hidden="true">↗</span></Link>
            </div>
          </header>

          <div className="ed-demo-grid">
            {demos.map((project, index) => (
              <Link key={project.slug} href={L(`/work/${project.slug}`)} className={`ed-demo ed-demo-${index + 1}`}>
                <div className="ed-demo-art"><ProjectVisual project={project} compact /></div>
                <div className="ed-demo-copy">
                  <p className="ed-demo-label">CONCEPT DEMO <span>·</span> {project.brand}</p>
                  <h3>{project.what}</h3>
                  <span className="ed-demo-open">Open demonstration <b aria-hidden="true">↗</b></span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <EditorialProcess t={t} />

      <section id="about" className="ed-about" aria-labelledby="ed-about-title">
        <div className="ed-wrap ed-about-grid">
          <p className="ed-kicker">A LITTLE ABOUT ME <span>/ 06</span></p>
          <figure className="ed-about-portrait">
            <img
              src="/img/portrait-bilal.webp"
              alt="Bilal Bugti — portrait"
              width={1024}
              height={1024}
              loading="lazy"
              decoding="async"
            />
            <figcaption>Bilal Bugti</figcaption>
          </figure>
          <div className="ed-about-copy">
            <h2 id="ed-about-title">Curiosity first.<br /><em>Useful work always.</em></h2>
            <p>I’m Bilal — a self-directed builder interested in the point where technology meets everyday business. I learn by making, testing and improving, then bring that thinking to products and systems people can actually use.</p>
            <p className="ed-about-small">I work across web, mobile, commerce and automation — choosing the simplest useful solution, not the biggest stack.</p>
            <div className="ed-about-actions">
              <Btn href={L('/contact')}>Let’s talk about your project</Btn>
              <a className="ed-text-link" href="https://wa.me/923134668930?text=Hi%20Bilal%2C%20I%27d%20like%20to%20discuss%20a%20project." target="_blank" rel="noopener noreferrer">WhatsApp <span aria-hidden="true">↗</span></a>
            </div>
          </div>
        </div>
        <div className="ed-about-bottom ed-wrap">
          <span>STRATEGY <b>·</b> DESIGN <b>·</b> BUILD</span>
          <span>BUILT WITH INTENT. MADE TO BE USED.</span>
        </div>
      </section>
    </div>
  );
}

function Pillar({ number, title, statement, detail, project, href, linkLabel }: {
  number: string; title: string; statement: string; detail: string;
  project: ContentProject; href: string; linkLabel: string;
}) {
  return (
    <article className="ed-pillar">
      <div className="ed-pillar-art"><ProjectVisual project={project} compact /></div>
      <div className="ed-pillar-text">
        <p className="ed-pillar-no">{number} <span> / PRACTICE</span></p>
        <h3>{title}</h3>
        <h4>{statement}</h4>
        <p>{detail}</p>
        <Link href={href} className="ed-text-link">{linkLabel} <span aria-hidden="true">↗</span></Link>
      </div>
    </article>
  );
}

function FisheryVisual() {
  return (
    <div className="ed-ui ed-fish-ui" aria-label="Illustrative multichannel order workflow">
      <div className="ed-ui-top"><span>ORDER DESK</span><span>RECREATED INTERFACE · SAMPLE DATA</span></div>
      <div className="ed-channel-tabs">
        <span className="ch-wa">WA <b>WhatsApp</b></span>
        <span className="ch-ig">IG <b>Instagram</b></span>
        <span className="ch-tt">TT <b>TikTok</b></span>
        <span className="ch-fb">FB <b>Facebook</b></span>
      </div>
      <div className="ed-fish-layout">
        <div className="ed-fish-inbox">
          <p className="ed-ui-label">INCOMING CONVERSATIONS</p>
          <div className="ed-message"><i>WA</i><span><b>Delivery question</b><small>Can you deliver this week?</small></span><em>New</em></div>
          <div className="ed-message"><i>IG</i><span><b>Product enquiry</b><small>I’d like to know the available options.</small></span><em>Review</em></div>
          <div className="ed-message"><i>TT</i><span><b>Order discussion</b><small>Can we confirm the quantity?</small></span><em>Active</em></div>
          <div className="ed-message"><i>FB</i><span><b>Purchase request</b><small>Please share the order details.</small></span><em>New</em></div>
        </div>
        <div className="ed-fish-flow">
          <p className="ed-ui-label">ORDER WORKFLOW</p>
          <div className="ed-flow-step"><i>01</i><span>Capture details</span></div>
          <div className="ed-flow-connector" />
          <div className="ed-flow-step"><i>02</i><span>Discuss & qualify</span></div>
          <div className="ed-flow-connector" />
          <div className="ed-flow-step ed-flow-done"><i>03</i><span>Confirm order intent</span></div>
          <div className="ed-flow-connector" />
          <div className="ed-flow-handoff"><b>Seller handoff</b><span>Ready for review</span></div>
        </div>
      </div>
      <div className="ed-ui-foot"><span>One conversation layer</span><span>Human review stays visible</span></div>
    </div>
  );
}

function ClinicVisual() {
  return (
    <div className="ed-ui ed-clinic-ui" aria-label="Illustrative clinic voice agent interface">
      <div className="ed-ui-top"><span>CLINIC VOICE ASSISTANT</span><span>DEMO · SAMPLE CONVERSATION</span></div>
      <div className="ed-clinic-main">
        <div className="ed-voice-orb"><span /><span /><span /><span /></div>
        <p className="ed-voice-status"><i /> VOICE SESSION · ACTIVE</p>
        <div className="ed-wave" aria-hidden="true">{Array.from({ length: 40 }, (_, i) => <i key={i} style={{ height: `${10 + ((i * 13) % 28)}px` }} />)}</div>
        <div className="ed-transcript">
          <p><b>CALLER</b><span>“Hello, I’d like some information about an appointment.”</span></p>
          <p><b>ASSISTANT</b><span>“Of course. I can help guide your enquiry.”</span></p>
        </div>
      </div>
      <div className="ed-clinic-footer"><span>Voice input</span><span>Conversation flow</span><span>Next step</span></div>
    </div>
  );
}
