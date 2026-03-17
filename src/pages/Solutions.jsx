import { Briefcase, Smartphone, Users, Cloud } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Solutions() {
  const useCases = [
    {
      icon: <Briefcase size={40} color="var(--accent-blue)" />,
      title: 'Remote Workforce Security',
      desc: 'Provide employees with fast, secure, direct-to-app access from anywhere, bypassing legacy VPN infrastructure.',
      scenario: 'A finance employee accesses internal accounting apps from a coffee shop without exposing the entire corporate subnet.'
    },
    {
      icon: <Smartphone size={40} color="var(--accent-purple)" />,
      title: 'BYOD (Bring Your Own Device)',
      desc: 'Secure access from unmanaged devices without an agent proxy, using browser-based isolation and strong posture checks.',
      scenario: 'Contractors using personal laptops securely access corporate wiki pages inside an isolated browser session.'
    },
    {
      icon: <Users size={40} color="var(--accent-green)" />,
      title: 'Third-Party & Vendor Access',
      desc: 'Eliminate the risk of vendor compromise by providing granular, time-bound access to very specific internal web apps.',
      scenario: 'A 3rd-party developer pushes code to an internal Git server for 2 hours before access is automatically revoked.'
    },
    {
      icon: <Cloud size={40} color="var(--accent-blue)" />,
      title: 'Multi-Cloud Environments',
      desc: 'Unify access policies across AWS, Azure, GCP, and on-prem data centers with a single cloud-delivered broker.',
      scenario: 'Admins authenticate once and seamlessly SSH into production servers on AWS and staging environments in Azure.'
    }
  ];

  return (
    <div style={{ paddingTop: '80px' }}>
      <section className="section text-center">
        <div className="container">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            style={{ fontSize: '3rem', color: 'white', marginBottom: '1.5rem' }}
          >
            Solutions & <span className="gradient-text">Use Cases</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.1 }}
            style={{ color: 'var(--text-secondary)', fontSize: '1.25rem', maxWidth: '700px', margin: '0 auto 4rem' }}
          >
            See how organizations solve real-world security challenges with Zero Trust Network Access.
          </motion.p>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '3rem' }}>
            {useCases.map((useCase, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, x: idx % 2 === 0 ? -30 : 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="glass-panel"
                style={{ padding: '3rem', display: 'flex', gap: '3rem', alignItems: 'center', textAlign: 'left', flexDirection: idx % 2 === 0 ? 'row' : 'row-reverse' }}
              >
                <div style={{ flex: '0 0 auto', background: 'rgba(255,255,255,0.03)', padding: '2rem', borderRadius: '50%', border: '1px solid var(--glass-border)' }}>
                  {useCase.icon}
                </div>
                <div>
                  <h3 style={{ fontSize: '2rem', color: 'white', marginBottom: '1rem' }}>{useCase.title}</h3>
                  <p style={{ color: 'var(--text-secondary)', fontSize: '1.125rem', marginBottom: '1.5rem' }}>{useCase.desc}</p>
                  <div style={{ background: 'rgba(0,0,0,0.3)', padding: '1.5rem', borderRadius: '8px', borderLeft: '4px solid var(--accent-blue)' }}>
                    <h4 style={{ color: 'var(--accent-blue)', marginBottom: '0.5rem', fontSize: '1rem', textTransform: 'uppercase', letterSpacing: '1px' }}>Real-World Scenario</h4>
                    <p style={{ color: 'var(--text-primary)', fontStyle: 'italic' }}>"{useCase.scenario}"</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
      
      {/* CSS for responsive reverse row */}
      <style dangerouslySetInnerHTML={{__html: `
        @media (max-width: 768px) {
          .glass-panel { flex-direction: column !important; text-align: center !important; }
        }
      `}} />
    </div>
  );
}
