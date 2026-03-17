import { Network, Fingerprint, Shield, Cloud, Server, Activity } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Features() {
  const features = [
    {
      icon: <Fingerprint size={48} color="var(--accent-blue)" />,
      title: 'Identity-Based Access Control',
      desc: 'Integrates with leading IdPs to enforce access based on contextual variables like user group, device posture, and location.'
    },
    {
      icon: <Activity size={48} color="var(--accent-purple)" />,
      title: 'Continuous Verification',
      desc: 'Security checks do not stop after the initial login. Tunnels continuously assess risk and behavior anomalies.'
    },
    {
      icon: <Network size={48} color="var(--accent-green)" />,
      title: 'Secure Remote Access',
      desc: 'A seamless, always-on connection that provides the same level of security and performance regardless of where the user is.'
    },
    {
      icon: <Server size={48} color="var(--accent-blue)" />,
      title: 'Application-Level Segmentation',
      desc: 'Users are connected to applications, not networks. Prevents lateral movement from infected hosts or compromised credentials.'
    },
    {
      icon: <Cloud size={48} color="var(--accent-purple)" />,
      title: 'Cloud-Native Architecture',
      desc: 'Delivered purely from the cloud. No hardware appliances to deploy, manage, or upgrade. Auto-scales infinitely.'
    },
    {
      icon: <Shield size={48} color="var(--accent-green)" />,
      title: 'Data Protection & Inspection',
      desc: 'Integrated with inline data loss prevention (DLP) and deep packet inspection for every single transaction.'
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
            Powerful <span className="gradient-text">Features</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.1 }}
            style={{ color: 'var(--text-secondary)', fontSize: '1.25rem', maxWidth: '700px', margin: '0 auto 4rem' }}
          >
            Transform how you connect and protect your workforce with military-grade zero trust capabilities.
          </motion.p>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem', textAlign: 'left' }}>
            {features.map((feature, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.1 }}
                className="glass-panel"
                style={{ padding: '2.5rem', transition: 'transform 0.3s ease', cursor: 'pointer' }}
                whileHover={{ y: -10, borderColor: 'var(--accent-blue)' }}
              >
                <div style={{ marginBottom: '1.5rem' }}>{feature.icon}</div>
                <h3 style={{ fontSize: '1.5rem', color: 'white', marginBottom: '1rem' }}>{feature.title}</h3>
                <p style={{ color: 'var(--text-secondary)', lineHeight: 1.7 }}>{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
