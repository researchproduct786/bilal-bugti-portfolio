type Agent = { name: string; role: string; detail: string; position: string; tag: string };
const agents: Agent[] = [
  { name: 'Tillo', role: 'Commerce agent', detail: 'Brings customer messages into one clear order flow.', position: '50% 0%', tag: 'ORDERS' },
  { name: 'Scout', role: 'Research agent', detail: 'Studies competitors, customer signals and market changes.', position: '100% 0%', tag: 'RESEARCH' },
  { name: 'Echo', role: 'Voice agent', detail: 'Handles first conversations, bookings and call enquiries.', position: '0% 100%', tag: 'VOICE' },
  { name: 'Spark', role: 'Content agent', detail: 'Turns research into campaign and content directions.', position: '50% 100%', tag: 'IDEAS' },
  { name: 'Relay', role: 'Automation agent', detail: 'Connects channels, records and the next responsible person.', position: '100% 100%', tag: 'OPERATIONS' },
];
function Sprite({ position, label, large = false }: { position: string; label: string; large?: boolean }) {
  return <div className={'ed-agent-sprite ' + (large ? 'is-large' : '')} style={{ backgroundPosition: position }} role="img" aria-label={label} />;
}
export function AgentStudio() {
  return (
    <section id="agents" className="ed-agents" aria-labelledby="ed-agents-title">
      <div className="ed-wrap">
        <header className="ed-section-head">
          <p className="ed-kicker">A COORDINATED AI TEAM <span>/ 04</span></p>
          <div>
            <h2 id="ed-agents-title">Specialists for the work.<br /><em>One system in charge.</em></h2>
            <p>One orchestrator routes the task to focused agents. Each has a job, a clear handoff and a human review point.</p>
          </div>
        </header>
        <div className="ed-agent-system">
          <article className="ed-agent-lead" data-direction="left">
            <div className="ed-agent-lead-art"><span className="ed-agent-halo" aria-hidden="true" /><Sprite position="0% 0%" label="Atlas, the coordinating AI agent" large /></div>
            <div className="ed-agent-lead-copy">
              <p className="ed-agent-tag">THE ORCHESTRATOR <span>·</span> 01</p>
              <h3>Atlas</h3>
              <p>Understands the goal, assigns the right specialist and keeps the whole workflow aligned.</p>
              <div className="ed-agent-status"><i /> Coordinates · routes · checks</div>
            </div>
          </article>
          <div className="ed-agent-grid" data-stagger>
            {agents.map((agent, index) => (
              <article className="ed-agent-card" key={agent.name}>
                <div className="ed-agent-card-art"><Sprite position={agent.position} label={agent.name + ' agent illustration'} /></div>
                <div className="ed-agent-card-copy">
                  <p className="ed-agent-tag">{agent.tag} <span>·</span> 0{index + 2}</p>
                  <h3>{agent.name}</h3><b>{agent.role}</b><p>{agent.detail}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
        <div className="ed-agent-flow" aria-label="AI agent workflow">
          <div className="ed-agent-flow-node"><small>01</small><b>Business goal</b></div><span aria-hidden="true">→</span>
          <div className="ed-agent-flow-node is-core"><small>02</small><b>Atlas routes</b></div><span aria-hidden="true">→</span>
          <div className="ed-agent-flow-node"><small>03</small><b>Specialist works</b></div><span aria-hidden="true">→</span>
          <div className="ed-agent-flow-node is-review"><small>04</small><b>Human review</b></div><span aria-hidden="true">→</span>
          <div className="ed-agent-flow-node"><small>05</small><b>Action delivered</b></div>
        </div>
        <p className="ed-agent-footnote">Illustrative system architecture. Agents are designed around the actual workflow — not added as decoration.</p>
      </div>
    </section>
  );
}
