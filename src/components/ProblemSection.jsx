import { AlertCircle, RouteOff, NavigationOff } from 'lucide-react';

export default function ProblemSection() {
  const problems = [
    {
      icon: <RouteOff size={24} />,
      title: 'Disrupted Navigation',
      desc: 'You frequently need essentials (ATM, food, fuel), but must exit navigation, search manually, and reconfigure routes. This breaks your flow.'
    },
    {
      icon: <AlertCircle size={24} />,
      title: 'Generic Suggestions',
      desc: 'Current apps provide broad, irrelevant results with no personal filtering for preferences like pure veg or specific brands.'
    },
    {
      icon: <NavigationOff size={24} />,
      title: 'Ignoring Convenience',
      desc: 'Navigation systems fail to consider practical constraints like same-side-of-road stops, minimizing road crossings or detour times.'
    }
  ];

  return (
    <section className="container" id="problem">
      <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
        <h2 style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)', marginBottom: '1rem' }}>
          Navigation today helps you <span className="text-gradient-subtle">reach faster</span>,<br />
          but not travel smarter.
        </h2>
        <p style={{ color: 'var(--text-secondary)', fontSize: '1.2rem', maxWidth: '600px', margin: '0 auto' }}>
          Modern apps are optimized for speed and shortest distance, failing to address the real-world friction users experience.
        </p>
      </div>

      <div className="grid-3 animate-up delay-200">
        {problems.map((prob, idx) => (
          <div key={idx} className="glass-card">
            <div className="icon-wrapper">
              {prob.icon}
            </div>
            <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>{prob.title}</h3>
            <p style={{ color: 'var(--text-secondary)' }}>{prob.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
