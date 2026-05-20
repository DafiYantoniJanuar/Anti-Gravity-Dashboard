import { motion } from 'framer-motion';
import { Construction } from 'lucide-react';

/**
 * PlaceholderPage — shown for navigation items not yet implemented.
 * Props:
 *  - title : string
 */
const PlaceholderPage = ({ title }) => (
  <motion.div
    style={{
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      minHeight: 420,
      gap: 20,
    }}
    initial={{ opacity: 0, scale: 0.95 }}
    animate={{ opacity: 1, scale: 1 }}
    transition={{ duration: 0.4 }}
  >
    <motion.div
      style={{
        width: 80,
        height: 80,
        borderRadius: '50%',
        background: 'rgba(124,58,237,0.12)',
        border: '1px solid rgba(124,58,237,0.25)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
      animate={{ y: [0, -8, 0] }}
      transition={{ repeat: Infinity, duration: 3, ease: 'easeInOut' }}
    >
      <Construction size={34} style={{ color: '#a855f7', opacity: 0.8 }} />
    </motion.div>

    <div style={{ textAlign: 'center' }}>
      <h2 style={{ fontSize: 20, fontWeight: 700, color: 'var(--color-text-primary)', marginBottom: 6 }}>
        {title}
      </h2>
      <p style={{ fontSize: 14, color: 'var(--color-text-secondary)', maxWidth: 340 }}>
        This section is under construction. Check back soon or explore the Dashboard and Products sections.
      </p>
    </div>

    <div
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: 8,
        padding: '8px 18px',
        borderRadius: 99,
        background: 'rgba(124,58,237,0.08)',
        border: '1px solid rgba(124,58,237,0.2)',
        fontSize: 12,
        fontWeight: 600,
        color: '#a855f7',
      }}
    >
      <span style={{ width: 6, height: 6, borderRadius: '50%', background: '#a855f7', boxShadow: '0 0 8px #a855f7' }} />
      Coming Soon
    </div>
  </motion.div>
);

export default PlaceholderPage;
