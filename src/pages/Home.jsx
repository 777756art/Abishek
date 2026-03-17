import { ArrowRight, ShieldCheck, Zap, Lock, Cloud } from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

export default function Home() {
  const benefits = [
    {
      icon: <ShieldCheck size={32} color="var(--accent-blue)" />,
      title: 'Identity-First Security',
      description: 'Access is granted based on verified identity and context, not network location.'
    },
    {
      icon: <Lock size={32} color="var(--accent-purple)" />,
      title: 'Invisible Attack Surface',
      description: 'Applications are hidden from discovery, protecting them from targeted attacks.'
    },
    {
      icon: <Zap size={32} color="var(--accent-green)" />,
      title: 'Lightning Fast Access',
      description: 'Direct-to-app connectivity eliminates VPN bottlenecks and improves user experience.'
    }
  ];

  return (
    <div style={{ paddingTop: '80px' }}>
      {/* Hero Section */}
      <section className="section" style={{ minHeight: '90vh', display: 'flex', alignItems: 'center', position: 'relative', overflow: 'hidden' }}>
        {/* Background Decorative Elements */}
        <div style={{ position: 'absolute', top: '10%', right: '10%', width: '400px', height: '400px', background: 'var(--accent-blue)', filter: 'blur(150px)', opacity: 0.15, borderRadius: '50%' }}></div>
        <div style={{ position: 'absolute', bottom: '10%', left: '5%', width: '300px', height: '300px', background: 'var(--accent-purple)', filter: 'blur(150px)', opacity: 0.15, borderRadius: '50%' }}></div>
        
        <div className="container" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '4rem', alignItems: 'center' }}>
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 style={{ fontSize: 'clamp(3rem, 6vw, 4.5rem)', marginBottom: '1.5rem', letterSpacing: '-0.02em', color: 'white' }}>
              Secure Access. <br/>
              <span className="gradient-text">Zero Trust.</span> <br/>
              Anywhere.
            </h1>
            <p style={{ color: 'var(--text-secondary)', fontSize: '1.125rem', marginBottom: '2.5rem', maxWidth: '500px' }}>
              Empower your workforce with seamless, lightning-fast application access without the risks and friction of traditional VPNs.
            </p>
            <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
              <Link to="/contact">
                <button className="btn-primary" style={{ padding: '0.875rem 2rem', fontSize: '1.125rem' }}>
                  Get Started <ArrowRight size={20} />
                </button>
              </Link>
              <Link to="/about">
                <button className="btn-secondary" style={{ padding: '0.875rem 2rem', fontSize: '1.125rem' }}>
                  Learn More
                </button>
              </Link>
            </div>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="animate-float"
            style={{ position: 'relative' }}
          >
            <div className="glass-panel" style={{ padding: '3rem', position: 'relative', overflow: 'hidden' }}>
              <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '4px', background: 'linear-gradient(90deg, transparent, var(--accent-blue), transparent)' }}></div>
              <Cloud size={120} color="var(--accent-blue)" style={{ margin: '0 auto', display: 'block', opacity: 0.8 }} />
              <div style={{ textAlign: 'center', marginTop: '2rem' }}>
                <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', background: 'rgba(16, 185, 129, 0.1)', color: 'var(--accent-green)', padding: '0.5rem 1rem', borderRadius: '20px', fontSize: '0.875rem', fontWeight: 600 }}>
                  <span className="glow-point" style={{ background: 'var(--accent-green)' }}></span>
                  Connection Encrypted
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Key Benefits */}
      <section className="section" style={{ background: 'var(--bg-secondary)' }}>
        <div className="container">
          <div className="text-center" style={{ marginBottom: '4rem' }}>
            <h2 style={{ fontSize: '2.5rem', color: 'white', marginBottom: '1rem' }}>Why Move Beyond VPN?</h2>
            <p style={{ color: 'var(--text-secondary)', maxWidth: '600px', margin: '0 auto' }}>ZTNA transforms connectivity by decoupling application access from network access.</p>
          </div>
          
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
            {benefits.map((benefit, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                whileHover={{ y: -10, boxShadow: '0 10px 30px -10px rgba(0,240,255,0.1)' }}
                className="glass-panel"
                style={{ padding: '2rem', transition: 'all 0.3s ease' }}
              >
                <div style={{ marginBottom: '1.5rem' }}>{benefit.icon}</div>
                <h3 style={{ fontSize: '1.25rem', color: 'white', marginBottom: '1rem' }}>{benefit.title}</h3>
                <p style={{ color: 'var(--text-secondary)' }}>{benefit.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
