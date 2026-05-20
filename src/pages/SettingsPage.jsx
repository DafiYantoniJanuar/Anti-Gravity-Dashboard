import { motion } from 'framer-motion';
import { Settings, Save, Bell, Shield, Palette } from 'lucide-react';

const SettingsPage = () => {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
      <div>
        <h2 style={{ fontSize: 22, fontWeight: 800, color: 'var(--color-text-primary)' }}>Settings</h2>
        <p style={{ fontSize: 14, color: 'var(--color-text-secondary)' }}>Manage your account and application preferences</p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: 20 }}>
        {/* Profile Settings */}
        <motion.div
          className="glass-card"
          style={{ padding: 24 }}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          <h3 style={{ fontSize: 16, fontWeight: 700, marginBottom: 20, display: 'flex', alignItems: 'center', gap: 8, color: 'var(--color-text-primary)' }}>
            <Settings size={18} style={{ color: '#a855f7' }} /> Profile Information
          </h3>
          <form style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <div>
              <label style={{ display: 'block', fontSize: 12, fontWeight: 600, color: 'var(--color-text-secondary)', marginBottom: 6 }}>Full Name</label>
              <input type="text" className="form-input" defaultValue="Alex Nova" />
            </div>
            <div>
              <label style={{ display: 'block', fontSize: 12, fontWeight: 600, color: 'var(--color-text-secondary)', marginBottom: 6 }}>Email Address</label>
              <input type="email" className="form-input" defaultValue="alex@antigravity.io" />
            </div>
            <div>
              <label style={{ display: 'block', fontSize: 12, fontWeight: 600, color: 'var(--color-text-secondary)', marginBottom: 6 }}>Role</label>
              <input type="text" className="form-input" defaultValue="Super Admin" disabled style={{ opacity: 0.7 }} />
            </div>
            <button type="button" className="btn-primary" style={{ marginTop: 8, alignSelf: 'flex-start' }}>
              <Save size={16} /> Save Changes
            </button>
          </form>
        </motion.div>

        {/* Preferences */}
        <motion.div
          className="glass-card"
          style={{ padding: 24 }}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.1 }}
        >
          <h3 style={{ fontSize: 16, fontWeight: 700, marginBottom: 20, display: 'flex', alignItems: 'center', gap: 8, color: 'var(--color-text-primary)' }}>
            <Palette size={18} style={{ color: '#06b6d4' }} /> Preferences
          </h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <ToggleOption icon={<Bell size={16} />} title="Email Notifications" desc="Receive daily summary emails" defaultChecked={true} />
            <div className="divider"></div>
            <ToggleOption icon={<Shield size={16} />} title="Two-Factor Authentication" desc="Require 2FA for login" defaultChecked={false} />
            <div className="divider"></div>
            <ToggleOption icon={<Palette size={16} />} title="Animations" desc="Enable UI animations and effects" defaultChecked={true} />
          </div>
        </motion.div>
      </div>
    </div>
  );
};

const ToggleOption = ({ icon, title, desc, defaultChecked }) => (
  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
    <div style={{ display: 'flex', alignItems: 'flex-start', gap: 12 }}>
      <div style={{ color: '#a855f7', marginTop: 2 }}>{icon}</div>
      <div>
        <div style={{ fontSize: 14, fontWeight: 600, color: 'var(--color-text-primary)' }}>{title}</div>
        <div style={{ fontSize: 12, color: 'var(--color-text-secondary)' }}>{desc}</div>
      </div>
    </div>
    <label style={{ position: 'relative', display: 'inline-block', width: 44, height: 24 }}>
      <input type="checkbox" defaultChecked={defaultChecked} style={{ opacity: 0, width: 0, height: 0 }} />
      <span style={{
        position: 'absolute', cursor: 'pointer', top: 0, left: 0, right: 0, bottom: 0,
        backgroundColor: defaultChecked ? '#7c3aed' : 'rgba(255,255,255,0.1)',
        transition: '0.4s', borderRadius: 24, border: '1px solid rgba(255,255,255,0.1)'
      }}>
        <span style={{
          position: 'absolute', content: '""', height: 18, width: 18, left: 3, bottom: 2,
          backgroundColor: 'white', transition: '0.4s', borderRadius: '50%',
          transform: defaultChecked ? 'translateX(20px)' : 'translateX(0)'
        }} />
      </span>
    </label>
  </div>
);

export default SettingsPage;
