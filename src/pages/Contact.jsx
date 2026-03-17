import { Mail, Phone, MapPin, Send, ShieldCheck, CheckCircle } from 'lucide-react';
import { motion } from 'framer-motion';
import { useState } from 'react';

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  };

  return (
    <div style={{ paddingTop: '80px' }}>
      <section className="section">
        <div className="container" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '4rem' }}>
          
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
          >
            <h1 style={{ fontSize: '3rem', color: 'white', marginBottom: '1rem' }}>
              Secure Your <span className="gradient-text">Future</span>
            </h1>
            <p style={{ color: 'var(--text-secondary)', fontSize: '1.25rem', marginBottom: '3rem' }}>
              Schedule a personalized demo to see how Zero Trust Network Access can reduce your attack surface and improve user experience.
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <div style={{ padding: '1rem', background: 'rgba(255,255,255,0.05)', borderRadius: '12px' }}>
                  <Mail size={24} color="var(--accent-blue)" />
                </div>
                <div>
                  <h4 style={{ color: 'white' }}>Email Us</h4>
                  <p style={{ color: 'var(--text-secondary)' }}>security@zscalerztna.demo</p>
                </div>
              </div>
              
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <div style={{ padding: '1rem', background: 'rgba(255,255,255,0.05)', borderRadius: '12px' }}>
                  <Phone size={24} color="var(--accent-purple)" />
                </div>
                <div>
                  <h4 style={{ color: 'white' }}>Call Us</h4>
                  <p style={{ color: 'var(--text-secondary)' }}>+1 (800) 555-0199</p>
                </div>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <div style={{ padding: '1rem', background: 'rgba(255,255,255,0.05)', borderRadius: '12px' }}>
                  <MapPin size={24} color="var(--accent-green)" />
                </div>
                <div>
                  <h4 style={{ color: 'white' }}>Headquarters</h4>
                  <p style={{ color: 'var(--text-secondary)' }}>120 Security Blvd, San Jose, CA</p>
                </div>
              </div>
            </div>

            <div style={{ marginTop: '3rem', padding: '2rem', border: '1px solid var(--glass-border)', borderRadius: '12px', background: 'var(--bg-secondary)' }}>
              <h4 style={{ color: 'white', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <ShieldCheck size={20} color="var(--accent-blue)" /> Trusted by Leaders
              </h4>
              <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', opacity: 0.5 }}>
                {/* Simulated trust badges */}
                <div style={{ padding: '0.5rem 1rem', background: 'rgba(255,255,255,0.1)', borderRadius: '4px', fontWeight: 'bold' }}>TECH CORP</div>
                <div style={{ padding: '0.5rem 1rem', background: 'rgba(255,255,255,0.1)', borderRadius: '4px', fontWeight: 'bold' }}>GLOBAL BANK</div>
                <div style={{ padding: '0.5rem 1rem', background: 'rgba(255,255,255,0.1)', borderRadius: '4px', fontWeight: 'bold' }}>HEALTH INC</div>
              </div>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="glass-panel"
            style={{ padding: '3rem' }}
          >
            <h3 style={{ fontSize: '2rem', color: 'white', marginBottom: '2rem' }}>Book a Demo</h3>
            
            {submitted ? (
              <div style={{ textAlign: 'center', padding: '4rem 0' }}>
                <CheckCircle size={64} color="var(--accent-green)" style={{ margin: '0 auto 1rem' }} />
                <h3 style={{ color: 'white', marginBottom: '0.5rem' }}>Request Received!</h3>
                <p style={{ color: 'var(--text-secondary)' }}>Our security experts will contact you shortly.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                <div>
                  <label style={{ display: 'block', color: 'var(--text-secondary)', marginBottom: '0.5rem', fontSize: '0.875rem' }}>Full Name</label>
                  <input required type="text" placeholder="John Doe" style={{ width: '100%', padding: '1rem', background: 'rgba(0,0,0,0.3)', border: '1px solid var(--glass-border)', borderRadius: '8px', color: 'white', fontSize: '1rem', outline: 'none' }} onFocus={(e) => e.target.style.borderColor = 'var(--accent-blue)'} onBlur={(e) => e.target.style.borderColor = 'var(--glass-border)'} />
                </div>
                
                <div>
                  <label style={{ display: 'block', color: 'var(--text-secondary)', marginBottom: '0.5rem', fontSize: '0.875rem' }}>Work Email</label>
                  <input required type="email" placeholder="john@company.com" style={{ width: '100%', padding: '1rem', background: 'rgba(0,0,0,0.3)', border: '1px solid var(--glass-border)', borderRadius: '8px', color: 'white', fontSize: '1rem', outline: 'none' }} onFocus={(e) => e.target.style.borderColor = 'var(--accent-blue)'} onBlur={(e) => e.target.style.borderColor = 'var(--glass-border)'} />
                </div>
                
                <div>
                  <label style={{ display: 'block', color: 'var(--text-secondary)', marginBottom: '0.5rem', fontSize: '0.875rem' }}>Company Size</label>
                  <select required style={{ width: '100%', padding: '1rem', background: 'rgba(0,0,0,0.3)', border: '1px solid var(--glass-border)', borderRadius: '8px', color: 'white', fontSize: '1rem', outline: 'none', appearance: 'none' }}>
                    <option value="">Select size...</option>
                    <option value="1-50">1 - 50 employees</option>
                    <option value="51-500">51 - 500 employees</option>
                    <option value="501+">501+ employees</option>
                  </select>
                </div>
                
                <button type="submit" className="btn-primary" style={{ width: '100%', padding: '1rem', marginTop: '1rem', fontSize: '1.125rem' }}>
                  Submit Request <Send size={20} />
                </button>
              </form>
            )}
          </motion.div>

        </div>
      </section>
    </div>
  );
}
