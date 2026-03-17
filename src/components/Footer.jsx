import { Link } from 'react-router-dom';
import { Shield, Twitter, Linkedin, Github } from 'lucide-react';

export default function Footer() {
  return (
    <footer style={{ borderTop: '1px solid var(--glass-border)', padding: '4rem 0 2rem', background: 'var(--bg-secondary)' }}>
      <div className="container" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '2rem', marginBottom: '3rem' }}>
        <div>
          <Link to="/" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem' }}>
            <Shield size={24} color="var(--accent-blue)" />
            <span style={{ fontWeight: 600, fontSize: '1.25rem' }} className="gradient-text">ZscalerZTNA</span>
          </Link>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: '1.5rem', maxWidth: '250px' }}>
            Securing user-to-application connectivity without relying on traditional VPNs. Never trust, always verify.
          </p>
          <div style={{ display: 'flex', gap: '1rem', color: 'var(--text-secondary)' }}>
            <a href="#" style={{ transition: 'color 0.3s' }} onMouseEnter={(e) => e.target.style.color='var(--accent-blue)'} onMouseLeave={(e) => e.target.style.color='var(--text-secondary)'}><Twitter size={20} /></a>
            <a href="#" style={{ transition: 'color 0.3s' }} onMouseEnter={(e) => e.target.style.color='var(--accent-blue)'} onMouseLeave={(e) => e.target.style.color='var(--text-secondary)'}><Linkedin size={20} /></a>
            <a href="#" style={{ transition: 'color 0.3s' }} onMouseEnter={(e) => e.target.style.color='var(--accent-blue)'} onMouseLeave={(e) => e.target.style.color='var(--text-secondary)'}><Github size={20} /></a>
          </div>
        </div>

        <div>
          <h4 style={{ color: 'white', marginBottom: '1rem' }}>Platform</h4>
          <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.5rem', color: 'var(--text-secondary)' }}>
            <li><Link to="/features">Features</Link></li>
            <li><Link to="/about">How it works</Link></li>
            <li><Link to="/solutions">Use Cases</Link></li>
          </ul>
        </div>

        <div>
          <h4 style={{ color: 'white', marginBottom: '1rem' }}>Company</h4>
          <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.5rem', color: 'var(--text-secondary)' }}>
            <li><Link to="/about">About Us</Link></li>
            <li><Link to="/contact">Contact</Link></li>
            <li><a href="#">Privacy Policy</a></li>
          </ul>
        </div>
      </div>
      
      <div className="container" style={{ textAlign: 'center', paddingTop: '2rem', borderTop: '1px solid var(--glass-border)', color: 'var(--text-secondary)', fontSize: '0.85rem' }}>
        <p>&copy; {new Date().getFullYear()} ZTNA Security Inc. All rights reserved.</p>
      </div>
    </footer>
  );
}
