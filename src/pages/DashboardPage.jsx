import { useMemo } from 'react';
import { motion } from 'framer-motion';
import StatsCard from '../components/StatsCard';
import { initialStats } from '../data/products';
import {
  TrendingUp, ShoppingBag, Activity,
  Package, AlertTriangle, CheckCircle,
} from 'lucide-react';

/**
 * DashboardPage — overview with stat cards and summary panels.
 * Props:
 *  - products : Product[]  (live state so stats update dynamically)
 */

const formatPrice = (n) =>
  new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(n);

const DashboardPage = ({ products }) => {
  // ── Compute stats dynamically from products ──────────────
  const stats = useMemo(() => {
    const totalProducts = products.length;
    const totalStock    = products.reduce((s, p) => s + p.stock, 0);
    const totalRevenue  = products.reduce((s, p) => s + p.price * p.stock, 0) + initialStats.revenue;
    const lowStock      = products.filter((p) => p.status === 'low_stock').length;
    const outOfStock    = products.filter((p) => p.status === 'out_of_stock').length;
    return { totalProducts, totalStock, totalRevenue, lowStock, outOfStock };
  }, [products]);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
      {/* ── Greeting banner ── */}
      <motion.div
        initial={{ opacity: 0, y: -16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45 }}
      >
        <h2 style={{ fontSize: 22, fontWeight: 800, color: 'var(--color-text-primary)', marginBottom: 4 }}>
          Welcome back, <span className="text-gradient">Alex 👋</span>
        </h2>
        <p style={{ fontSize: 14, color: 'var(--color-text-secondary)' }}>
          Here's what's happening across your store today.
        </p>
      </motion.div>

      {/* ── Stat Cards ── */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))', gap: 16 }}>
        <StatsCard
          icon="users"
          title="Total Users"
          value={initialStats.totalUsers.toLocaleString('id-ID')}
          change="+8.4%"
          positive
          delay={0}
        />
        <StatsCard
          icon="products"
          title="Total Products"
          value={stats.totalProducts}
          change={stats.totalProducts > 7 ? `+${stats.totalProducts - 7}` : '0'}
          positive={stats.totalProducts >= 7}
          delay={0.08}
        />
        <StatsCard
          icon="orders"
          title="Total Orders"
          value={initialStats.totalOrders.toLocaleString('id-ID')}
          change="+5.2%"
          positive
          delay={0.16}
        />
        <StatsCard
          icon="revenue"
          title="Revenue"
          value={formatPrice(stats.totalRevenue)}
          change="+12.7%"
          positive
          delay={0.24}
        />
      </div>

      {/* ── Secondary row ── */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 16 }}>
        {/* Quick Summary */}
        <motion.div
          className="glass-card"
          style={{ padding: 24 }}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.32 }}
        >
          <h3 style={{ fontSize: 14, fontWeight: 700, color: 'var(--color-text-primary)', marginBottom: 16, display: 'flex', alignItems: 'center', gap: 8 }}>
            <Activity size={16} style={{ color: '#a855f7' }} /> Inventory Summary
          </h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <SummaryRow icon={<Package size={14} />} label="Total Products"   value={stats.totalProducts}           color="#60a5fa" />
            <SummaryRow icon={<ShoppingBag size={14} />} label="Items in Stock" value={stats.totalStock}            color="#34d399" />
            <SummaryRow icon={<AlertTriangle size={14} />} label="Low Stock"   value={stats.lowStock}               color="#fbbf24" />
            <SummaryRow icon={<CheckCircle size={14} />} label="Out of Stock"  value={stats.outOfStock}             color="#f87171" />
          </div>
        </motion.div>

        {/* Top Products */}
        <motion.div
          className="glass-card"
          style={{ padding: 24 }}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.4 }}
        >
          <h3 style={{ fontSize: 14, fontWeight: 700, color: 'var(--color-text-primary)', marginBottom: 16, display: 'flex', alignItems: 'center', gap: 8 }}>
            <TrendingUp size={16} style={{ color: '#a855f7' }} /> Top Products by Value
          </h3>
          {products.length === 0 ? (
            <p style={{ fontSize: 13, color: 'var(--color-text-secondary)', textAlign: 'center', padding: '20px 0' }}>
              No products yet.
            </p>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {[...products]
                .sort((a, b) => b.price * b.stock - a.price * a.stock)
                .slice(0, 4)
                .map((p, i) => (
                  <div key={p.id} style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    <div style={{
                      width: 24, height: 24, borderRadius: 7,
                      background: `linear-gradient(135deg, rgba(124,58,237,${0.6 - i * 0.1}), rgba(37,99,235,${0.4 - i * 0.06}))`,
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      fontSize: 11, fontWeight: 700, color: '#fff', flexShrink: 0,
                    }}>{i + 1}</div>
                    <span style={{ flex: 1, fontSize: 13, color: 'var(--color-text-primary)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                      {p.name}
                    </span>
                    <span style={{ fontSize: 12, fontWeight: 600, color: '#a855f7', flexShrink: 0 }}>
                      {formatPrice(p.price)}
                    </span>
                  </div>
                ))}
            </div>
          )}
        </motion.div>
      </div>
    </div>
  );
};

/** Small inline summary row with icon + label + value. */
const SummaryRow = ({ icon, label, value, color }) => (
  <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
    <div style={{
      width: 28, height: 28, borderRadius: 8,
      background: `${color}18`,
      border: `1px solid ${color}30`,
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      color,
    }}>
      {icon}
    </div>
    <span style={{ flex: 1, fontSize: 13, color: 'var(--color-text-secondary)' }}>{label}</span>
    <span style={{ fontSize: 14, fontWeight: 700, color: 'var(--color-text-primary)' }}>{value}</span>
  </div>
);

export default DashboardPage;
