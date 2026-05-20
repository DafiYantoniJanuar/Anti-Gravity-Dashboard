import { motion } from 'framer-motion';
import { BarChart3, Activity, TrendingUp, PieChart } from 'lucide-react';

const AnalyticsPage = () => {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
      <div>
        <h2 style={{ fontSize: 22, fontWeight: 800, color: 'var(--color-text-primary)' }}>Analytics Overview</h2>
        <p style={{ fontSize: 14, color: 'var(--color-text-secondary)' }}>Performance metrics and insights</p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 16 }}>
        {/* Traffic Source */}
        <motion.div
          className="glass-card"
          style={{ padding: 24 }}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 20, display: 'flex', alignItems: 'center', gap: 8 }}>
            <PieChart size={18} style={{ color: '#06b6d4' }} /> Traffic Sources
          </h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <ProgressBar label="Direct" value={45} color="#7c3aed" />
            <ProgressBar label="Organic Search" value={30} color="#2563eb" />
            <ProgressBar label="Social Media" value={15} color="#06b6d4" />
            <ProgressBar label="Referral" value={10} color="#10b981" />
          </div>
        </motion.div>

        {/* System Health */}
        <motion.div
          className="glass-card"
          style={{ padding: 24 }}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.1 }}
        >
          <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 20, display: 'flex', alignItems: 'center', gap: 8 }}>
            <Activity size={18} style={{ color: '#10b981' }} /> System Health
          </h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
             <ProgressBar label="Server Uptime" value={99.9} color="#10b981" />
             <ProgressBar label="CPU Usage" value={42} color="#f59e0b" />
             <ProgressBar label="Memory Usage" value={78} color="#f43f5e" />
             <ProgressBar label="Network Load" value={25} color="#06b6d4" />
          </div>
        </motion.div>
      </div>
    </div>
  );
};

const ProgressBar = ({ label, value, color }) => (
  <div>
    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6, fontSize: 13, fontWeight: 600 }}>
      <span style={{ color: 'var(--color-text-secondary)' }}>{label}</span>
      <span style={{ color: 'var(--color-text-primary)' }}>{value}%</span>
    </div>
    <div style={{ height: 8, borderRadius: 4, background: 'rgba(255,255,255,0.05)', overflow: 'hidden' }}>
      <motion.div
        initial={{ width: 0 }}
        animate={{ width: `${value}%` }}
        transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
        style={{ height: '100%', background: color, borderRadius: 4, boxShadow: `0 0 10px ${color}80` }}
      />
    </div>
  </div>
);

export default AnalyticsPage;
