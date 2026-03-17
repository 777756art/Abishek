import { Network, Search, UserCheck, ShieldOff, AlertTriangle } from 'lucide-react';
import { motion } from 'framer-motion';

export default function About() {
  return (
    <div style={{ paddingTop: '80px' }}>
      {/* Header */}
      <section className="section" style={{ background: 'var(--bg-secondary)', textAlign: 'center' }}>
        <div className="container">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            style={{ fontSize: '3rem', color: 'white', marginBottom: '1.5rem' }}
          >
            What is <span className="gradient-text">ZTNA</span>?
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            style={{ color: 'var(--text-secondary)', fontSize: '1.25rem', maxWidth: '800px', margin: '0 auto' }}
          >
            Zero Trust Network Access securely connects users to private applications without placing them on the corporate network or exposing those apps to the internet.
          </motion.p>
        </div>
      </section>

      {/* Core Concept */}
      <section className="section">
        <div className="container text-center">
          <h2 style={{ fontSize: '2.5rem', color: 'white', marginBottom: '2rem' }}>Never Trust, Always Verify</h2>
          <div style={{ position: 'relative', maxWidth: '800px', margin: '0 auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div className="glass-panel" style={{ padding: '2rem', flex: 1 }}>
              <UserCheck size={48} color="var(--accent-blue)" style={{ margin: '0 auto 1rem' }} />
              <h4 style={{ color: 'white', marginBottom: '0.5rem' }}>1. Authenticate</h4>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem' }}>Verify user identity and device posture.</p>
            </div>
            
            <div style={{ width: '50px', height: '4px', background: 'var(--glass-border)' }}></div>
            
            <div className="glass-panel" style={{ padding: '2rem', flex: 1 }}>
              <Search size={48} color="var(--accent-purple)" style={{ margin: '0 auto 1rem' }} />
              <h4 style={{ color: 'white', marginBottom: '0.5rem' }}>2. Evaluate</h4>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem' }}>Assess context & policy requirements.</p>
            </div>
            
            <div style={{ width: '50px', height: '4px', background: 'var(--glass-border)' }}></div>
            
            <div className="glass-panel" style={{ padding: '2rem', flex: 1 }}>
              <Network size={48} color="var(--accent-green)" style={{ margin: '0 auto 1rem' }} />
              <h4 style={{ color: 'white', marginBottom: '0.5rem' }}>3. Connect</h4>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem' }}>Create 1:1 encrypted connection to app.</p>
            </div>
          </div>
        </div>
      </section>

      {/* VS VPN comparison */}
      <section className="section" style={{ background: 'var(--bg-secondary)' }}>
        <div className="container">
          <h2 style={{ fontSize: '2.5rem', color: 'white', marginBottom: '3rem', textAlign: 'center' }}>ZTNA vs Legacy VPN</h2>
          
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem' }}>
            {/* Legacy VPN */}
            <div className="glass-panel" style={{ padding: '3rem', borderLeft: '4px solid #ef4444' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '2rem' }}>
                <AlertTriangle size={32} color="#ef4444" />
                <h3 style={{ fontSize: '1.5rem', color: 'white' }}>Legacy VPN</h3>
              </div>
              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                <li style={{ color: 'var(--text-secondary)' }}>❌ <b style={{color:'white'}}>Network Access:</b> Connects users to the entire network.</li>
                <li style={{ color: 'var(--text-secondary)' }}>❌ <b style={{color:'white'}}>Implicit Trust:</b> Once inside, users are trusted.</li>
                <li style={{ color: 'var(--text-secondary)' }}>❌ <b style={{color:'white'}}>Exposed Apps:</b> Apps are visible on the internet.</li>
                <li style={{ color: 'var(--text-secondary)' }}>❌ <b style={{color:'white'}}>Poor UX:</b> Backhauling traffic causes latency.</li>
              </ul>
            </div>
            
            {/* ZTNA */}
            <div className="glass-panel" style={{ padding: '3rem', borderLeft: '4px solid var(--accent-green)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '2rem' }}>
                <ShieldOff size={32} color="var(--accent-green)" />
                <h3 style={{ fontSize: '1.5rem', color: 'white' }}>Zscaler ZTNA</h3>
              </div>
              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                <li style={{ color: 'var(--text-secondary)' }}>✅ <b style={{color:'white'}}>App-Level Access:</b> Connects users only to specific apps.</li>
                <li style={{ color: 'var(--text-secondary)' }}>✅ <b style={{color:'white'}}>Continuous Verify:</b> Trust is re-evaluated constantly.</li>
                <li style={{ color: 'var(--text-secondary)' }}>✅ <b style={{color:'white'}}>Dark Apps:</b> Apps are hidden behind the Zscaler cloud.</li>
                <li style={{ color: 'var(--text-secondary)' }}>✅ <b style={{color:'white'}}>Fast Experience:</b> Direct connectivity worldwide.</li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
