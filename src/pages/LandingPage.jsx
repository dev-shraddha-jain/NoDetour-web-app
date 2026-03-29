import { useState } from 'react';
import Hero from '../components/Hero';
import ProblemSection from '../components/ProblemSection';
import SolutionSection from '../components/SolutionSection';
import { X } from 'lucide-react';

export default function LandingPage() {
  const [showComingSoon, setShowComingSoon] = useState(false);

  const toggleComingSoon = () => setShowComingSoon(!showComingSoon);

  return (
    <main>
      <nav style={{ padding: '1.5rem 0', borderBottom: '1px solid rgba(255,255,255,0.05)', position: 'fixed', top: 0, width: '100%', background: 'rgba(5, 5, 5, 0.8)', backdropFilter: 'blur(10px)', WebkitBackdropFilter: 'blur(10px)', zIndex: 100 }}>
        <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ fontSize: '1.5rem', fontWeight: '800', letterSpacing: '-0.02em' }}>
            No<span className="text-gradient">Detour</span>
          </div>
          <button 
            className="btn-primary" 
            style={{ padding: '0.5rem 1.5rem', fontSize: '0.9rem' }}
            onClick={toggleComingSoon}
          >
            Get Started
          </button>
        </div>
      </nav>
      
      <Hero onGetStarted={toggleComingSoon} />
      <ProblemSection />
      <SolutionSection />
      
      <footer style={{ borderTop: '1px solid rgba(255,255,255,0.05)', padding: '4rem 0', textAlign: 'center' }}>
        <div className="container">
          <h2 style={{ fontSize: '2rem', marginBottom: '1rem' }}>Ready for effortless navigation?</h2>
          <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem' }}>
            NoDetour is not just about reaching faster. It's about making every journey smoother and safer.
          </p>
          <div style={{ opacity: 0.5, fontSize: '0.9rem' }}>
            &copy; {new Date().getFullYear()} NoDetour. All rights reserved.
          </div>
        </div>
      </footer>

      {showComingSoon && (
        <div style={{ 
          position: 'fixed', 
          top: 0, 
          left: 0, 
          width: '100%', 
          height: '100%', 
          background: 'rgba(0,0,0,0.85)', 
          backdropFilter: 'blur(10px)', 
          zIndex: 1000, 
          display: 'flex', 
          alignItems: 'center', 
          justifyContent: 'center',
          padding: '2rem'
        }}>
          <div className="glass-card animate-up" style={{ 
            maxWidth: '500px', 
            textAlign: 'center', 
            position: 'relative',
            padding: '3rem 2rem'
          }}>
            <button 
              onClick={toggleComingSoon}
              style={{ 
                position: 'absolute', 
                top: '1.5rem', 
                right: '1.5rem', 
                background: 'none', 
                border: 'none', 
                color: 'var(--text-secondary)', 
                cursor: 'pointer' 
              }}
            >
              <X size={24} />
            </button>
            <h2 className="text-gradient" style={{ fontSize: '2.5rem', marginBottom: '1.5rem' }}>Coming Soon</h2>
            <p style={{ fontSize: '1.2rem', marginBottom: '2rem', lineHeight: '1.6' }}>
              Reimagining navigation with AI.<br />
              NoDetour is on its way—designed to make every journey smarter, not just faster.
            </p>
            <button className="btn-primary" onClick={toggleComingSoon}>
              Got it
            </button>
          </div>
        </div>
      )}
    </main>
  );
}
