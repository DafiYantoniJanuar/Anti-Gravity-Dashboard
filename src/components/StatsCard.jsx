import { motion } from 'framer-motion';
import {
  Users,
  Package,
  ShoppingCart,
  TrendingUp,
  ArrowUpRight,
  ArrowDownRight,
} from 'lucide-react';

/**
 * StatsCard — floating glassmorphism card with icon + trend indicator.
 * Props:
 *  - title      : string
 *  - value      : string | number
 *  - change     : string (e.g. "+12.5%")
 *  - positive   : boolean
 *  - colorClass : CSS class for orb color
 *  - icon       : 'users' | 'products' | 'orders' | 'revenue'
 *  - delay      : animation delay (seconds)
 */

const icons = {
  users:    { Icon: Users,        gradient: 'linear-gradient(135deg,#7c3aed,#a855f7)', shadow: 'rgba(124,58,237,0.4)' },
  products: { Icon: Package,      gradient: 'linear-gradient(135deg,#2563eb,#3b82f6)', shadow: 'rgba(37,99,235,0.4)'  },
  orders:   { Icon: ShoppingCart, gradient: 'linear-gradient(135deg,#06b6d4,#22d3ee)', shadow: 'rgba(6,182,212,0.4)'  },
  revenue:  { Icon: TrendingUp,   gradient: 'linear-gradient(135deg,#10b981,#34d399)', shadow: 'rgba(16,185,129,0.4)' },
};

const colorClasses = {
  users:    'stat-card-purple',
  products: 'stat-card-blue',
  orders:   'stat-card-cyan',
  revenue:  'stat-card-green',
};

const StatsCard = ({ title, value, change, positive = true, icon = 'users', delay = 0 }) => {
  const { Icon, gradient, shadow } = icons[icon];
  const TrendIcon = positive ? ArrowUpRight : ArrowDownRight;
  const trendColor = positive ? '#34d399' : '#f87171';

  return (
    <motion.div
      className={`glass-card stat-card ${colorClasses[icon]}`}
      style={{ padding: '24px' }}
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay, ease: 'easeOut' }}
      whileHover={{ y: -6 }}
    >
      {/* Icon bubble */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 16 }}>
        <div
          style={{
            width: 48,
            height: 48,
            borderRadius: 14,
            background: gradient,
            boxShadow: `0 8px 24px ${shadow}`,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <Icon size={22} color="#fff" strokeWidth={2} />
        </div>

        {/* Trend badge */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 2,
            background: positive ? 'rgba(52,211,153,0.12)' : 'rgba(248,113,113,0.12)',
            border: `1px solid ${positive ? 'rgba(52,211,153,0.3)' : 'rgba(248,113,113,0.3)'}`,
            borderRadius: 99,
            padding: '3px 8px',
            fontSize: 12,
            fontWeight: 600,
            color: trendColor,
          }}
        >
          <TrendIcon size={13} />
          {change}
        </div>
      </div>

      {/* Value */}
      <div style={{ fontSize: 28, fontWeight: 700, letterSpacing: '-0.02em', color: 'var(--color-text-primary)', marginBottom: 4 }}>
        {value}
      </div>

      {/* Title */}
      <div style={{ fontSize: 13, fontWeight: 500, color: 'var(--color-text-secondary)' }}>
        {title}
      </div>
    </motion.div>
  );
};

export default StatsCard;
