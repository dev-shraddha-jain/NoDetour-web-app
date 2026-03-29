import { Zap, Target, MessageSquare, Compass } from 'lucide-react';

export default function SolutionSection() {
  const solutions = [
    {
      icon: <Target size={24} />,
      title: 'Continuous On-Route Assistance',
      desc: 'Surfaces relevant stops along your actual path, not just generic nearby places. No need to exit navigation.'
    },
    {
      icon: <Zap size={24} />,
      title: 'Convenience-First Routing Engine',
      desc: 'Prioritizes same-side-of-road stops, no unnecessary road crossings, and minimal detour distances automatically.'
    },
    {
      icon: <Compass size={24} />,
      title: 'Deep Personalization',
      desc: 'User-defined preferences (pure veg, budget, brand) are filtered before displaying to show only relevant options.'
    },
    {
      icon: <MessageSquare size={24} />,
      title: 'AI Conversational Interface',
      desc: 'Simply say "Find ATM on my way without crossing the road." AI converts intent to structured route updates.'
    }
  ];

  return (
    <section className="container" id="solution" style={{ marginTop: '4rem', paddingBottom: '8rem' }}>
      <div style={{ marginBottom: '4rem' }}>
        <div className="icon-wrapper blue">
          <Zap size={24} />
        </div>
        <h2 style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', marginBottom: '1rem' }}>
          The Solution: <span className="text-gradient">NoDetour</span>
        </h2>
        <p style={{ color: 'var(--text-secondary)', fontSize: '1.2rem', maxWidth: '600px' }}>
          NoDetour introduces a convenience-first navigation layer on top of traditional routing. It transforms navigation from a passive routing tool into an active travel assistant.
        </p>
      </div>

      <div className="grid-2 animate-up delay-200">
        {solutions.map((sol, idx) => (
          <div key={idx} className="glass-card" style={{ display: 'flex', gap: '1.5rem', alignItems: 'flex-start' }}>
            <div className="icon-wrapper blue" style={{ flexShrink: 0, marginBottom: 0 }}>
              {sol.icon}
            </div>
            <div>
              <h3 style={{ fontSize: '1.3rem', marginBottom: '0.5rem' }}>{sol.title}</h3>
              <p style={{ color: 'var(--text-secondary)' }}>{sol.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
