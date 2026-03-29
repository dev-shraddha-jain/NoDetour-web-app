import { ArrowRight, MapPin } from 'lucide-react';

export default function Hero({ onGetStarted }) {
  return (
    <section className="container" style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', paddingTop: '80px' }}>
      <div style={{ maxWidth: '800px', margin: '0 auto', textAlign: 'center' }}>
        <div className="animate-up delay-100" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', background: 'rgba(59, 130, 246, 0.1)', padding: '0.5rem 1rem', borderRadius: '50px', color: 'var(--accent-blue)', marginBottom: '2rem', fontWeight: '500' }}>
          <MapPin size={18} />
          <span>The Future of Travel</span>
        </div>
        <h1 className="animate-up delay-200" style={{ fontSize: 'clamp(3rem, 8vw, 5.5rem)', marginBottom: '1.5rem', letterSpacing: '-0.02em' }}>
          Convenience-First <br />
          <span className="text-gradient">Navigation Assistant</span>
        </h1>
        <p className="animate-up delay-300" style={{ fontSize: '1.25rem', color: 'var(--text-secondary)', marginBottom: '3rem', maxWidth: '600px', margin: '0 auto 3rem auto' }}>
          NoDetour enhances your journeys by intelligently suggesting useful stops <i>on the way</i> and dynamically optimizing routes based on real-world convenience—not just speed.
        </p>
        <div className="animate-up delay-300" style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
          <button className="btn-primary" onClick={onGetStarted}>
            Get Started <ArrowRight size={20} />
          </button>
          <button 
            className="btn-secondary"
            onClick={() => document.getElementById('solution')?.scrollIntoView({ behavior: 'smooth' })}
          >
            See How It Works
          </button>
        </div>
      </div>
    </section>
  );
}
