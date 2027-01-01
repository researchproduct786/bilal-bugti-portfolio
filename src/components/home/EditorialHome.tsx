import Link from 'next/link';
import type { Dict } from '@/i18n/en';
import type { SiteContent } from '@/i18n/content/types';
import { ProjectVisual } from '@/components/visuals/ProjectVisual';
import { Btn } from '@/components/site/Btn';
import { EditorialProcess } from './EditorialProcess';
import { AgentStudio } from './AgentStudio';
import { VoiceAgentDemo } from './VoiceAgentDemo';
import { RobotGuide } from './RobotGuide';
import { Stories } from './Stories';

type Props = { t: Dict; c: SiteContent; L: (path: string) => string };

export function EditorialHome({ t, c, L }: Props) {
  const demos = c.projects;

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

          <figure className="ed-portrait" data-depth="0.16">
            <img
              src="/img/portrait-bilal.webp"
              alt="Portrait of Bilal Bugti"
              data-hero-subject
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

      <RobotGuide />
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
              <p>A real multichannel order system for a fishery business. It unified WhatsApp, Instagram, TikTok and Facebook messages, qualified order conversations and sent confirmed orders to the seller.</p>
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
            <div className="ed-case-visual"><VoiceAgentDemo /></div>
          </article>
          <p className="ed-private-note">More private builds can be discussed directly. Client confidentiality comes first.</p>
        </div>
      </section>

      <Stories />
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
            <Pillar number="01" title="Attract" statement="Turn attention into enquiries." detail="Websites, Shopify stores and focused campaigns that make it easy to choose you." kind="attract" href={L('/services/digital-product-development')} linkLabel="Explore digital products" />
            <Pillar number="02" title="Build" statement="Make the useful idea real." detail="Mobile apps and custom products designed around the way people actually work." kind="build" href={L('/services/digital-product-development')} linkLabel="Explore apps & products" />
            <Pillar number="03" title="Connect" statement="Make every tool work together." detail="AI agents, automation, CRM and order workflows that reduce repeated work." kind="connect" href={L('/services/ai-business-systems')} linkLabel="Explore connected systems" />
          </div>
        </div>
      </section>

      <AgentStudio />

      <section className="ed-lab" aria-labelledby="ed-lab-title">
        <div className="ed-wrap">
          <header className="ed-lab-head">
            <div>
              <p className="ed-kicker">THE BUILD LAB <span>/ 05</span></p>
              <h2 id="ed-lab-title">Try the work.<br /><em>Not just the words.</em></h2>
            </div>
            <div>
              <p>Six interactive concept builds. Open one and explore the interface.</p>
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
          <p className="ed-kicker">A LITTLE ABOUT ME <span>/ 07</span></p>
          <figure className="ed-about-portrait">
            <img
              src="/img/portrait-about.webp"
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
            <p>I’m Bilal — a self-directed builder. I bring 3 years of hands-on experience building digital products and business systems that make work simpler.</p>
            <p className="ed-about-small">I work across web, mobile, e-commerce and automation — choosing the simplest useful solution, not the biggest stack.</p>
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

function Pillar({ number, title, statement, detail, kind, href, linkLabel }: {
  number: string; title: string; statement: string; detail: string;
  kind: 'attract' | 'build' | 'connect'; href: string; linkLabel: string;
}) {
  return (
    <article className="ed-pillar" data-direction={kind === 'build' ? 'up' : kind === 'attract' ? 'left' : 'right'}>
      <div className="ed-pillar-art"><PillarArt kind={kind} /></div>
      <div className="ed-pillar-text">
        <p className="ed-pillar-no">{number} <span> / PRACTICE</span></p>
        <h3>{title}</h3><h4>{statement}</h4><p>{detail}</p>
        <Link href={href} className="ed-text-link">{linkLabel} <span aria-hidden="true">↗</span></Link>
      </div>
    </article>
  );
}
function PillarArt({ kind }: { kind: 'attract' | 'build' | 'connect' }) {
  if (kind === 'attract') return (
    <div className="ed-pillar-visual ed-pillar-attract" aria-label="Customer discovery to online storefront workflow">
      <div className="ed-visual-kicker">DISCOVERY → STOREFRONT</div>
      <div className="ed-attract-source"><span>Social</span><span>Search</span><span>Campaign</span></div><div className="ed-visual-line"><i /></div>
      <div className="ed-store-preview">
        <div className="ed-store-top"><b>YOUR STORE</b><span>COLLECTION · NEW IN</span></div>
        <div className="ed-store-product"><i /><span>Studio lamp<small>Designed for everyday spaces</small></span><b>$84</b></div>
        <div className="ed-store-product"><i /><span>Pour-over set<small>Explore the collection</small></span><b>$62</b></div>
        <div className="ed-store-action">VIEW PRODUCT <span>↗</span></div>
      </div>
    </div>
  );
  if (kind === 'build') return (
    <div className="ed-pillar-visual ed-pillar-build" aria-label="Custom mobile product interface">
      <div className="ed-visual-kicker">A PRODUCT THAT FITS THE JOB</div>
      <div className="ed-phone-preview">
        <div className="ed-phone-speaker" />
        <div className="ed-phone-head"><small>WORKSPACE</small><b>Good morning.</b><span>Your day, in one place.</span></div>
        <div className="ed-phone-stats"><span><b>Orders</b><small>Ready to review</small></span><i>↗</i></div>
        <div className="ed-phone-stats"><span><b>Customers</b><small>Recent conversations</small></span><i>↗</i></div>
        <div className="ed-phone-nav"><i/><i/><i/><i/></div>
      </div><div className="ed-build-orbit"><span>Mobile</span><span>Web</span><span>One system</span></div>
    </div>
  );
  return (
    <div className="ed-pillar-visual ed-pillar-connect" aria-label="Social inbox routed into one business workflow">
      <div className="ed-visual-kicker">CHANNELS → ONE WORKFLOW</div>
      <div className="ed-connect-channels"><span>WhatsApp</span><span>Instagram</span><span>TikTok</span><span>Facebook</span></div>
      <div className="ed-visual-line"><i /></div><div className="ed-connect-core"><b>AI ROUTER</b><small>Understand · qualify · route</small></div>
      <div className="ed-connect-branches"><span>Order sheet</span><span>CRM</span><span>Seller handoff</span></div><div className="ed-connect-foot">Human approval stays in control</div>
    </div>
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

