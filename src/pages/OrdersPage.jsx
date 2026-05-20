import { motion } from 'framer-motion';
import { ShoppingCart, Search, Eye } from 'lucide-react';

const dummyOrders = [
  { id: 'ORD-001', customer: 'Emma Watson', date: '2026-05-20', status: 'Completed', total: 4998000 },
  { id: 'ORD-002', customer: 'John Doe', date: '2026-05-19', status: 'Processing', total: 1850000 },
  { id: 'ORD-003', customer: 'Alice Smith', date: '2026-05-18', status: 'Shipped', total: 3200000 },
  { id: 'ORD-004', customer: 'Bob Johnson', date: '2026-05-18', status: 'Completed', total: 950000 },
  { id: 'ORD-005', customer: 'Charlie Brown', date: '2026-05-17', status: 'Pending', total: 5600000 },
];

const statusConfig = {
  Completed:  { cls: 'badge-green' },
  Processing: { cls: 'badge-blue' },
  Shipped:    { cls: 'badge-purple' }, // We'll map to blue for now, or add purple badge
  Pending:    { cls: 'badge-yellow' },
};

const formatPrice = (n) =>
  new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(n);

const OrdersPage = () => {
  return (
    <motion.div
      className="glass-card"
      style={{ padding: 0, overflow: 'hidden' }}
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div style={{
        padding: '20px 24px',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        borderBottom: '1px solid var(--color-border)',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
           <div style={{
            width: 36, height: 36, borderRadius: 10,
            background: 'linear-gradient(135deg,#06b6d4,#2563eb)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            boxShadow: '0 6px 16px rgba(6,182,212,0.4)',
          }}>
            <ShoppingCart size={17} color="#fff" />
          </div>
          <div>
            <h2 style={{ fontSize: 16, fontWeight: 700, color: 'var(--color-text-primary)' }}>
              Recent Orders
            </h2>
            <p style={{ fontSize: 13, color: 'var(--color-text-secondary)', marginTop: 2 }}>
              Manage and track customer orders
            </p>
          </div>
        </div>
      </div>

      <div style={{ overflowX: 'auto' }}>
        <table className="data-table" style={{ minWidth: 640 }}>
          <thead>
            <tr>
              <th>Order ID</th>
              <th>Customer</th>
              <th>Date</th>
              <th>Total</th>
              <th>Status</th>
              <th style={{ textAlign: 'right' }}>Action</th>
            </tr>
          </thead>
          <tbody>
            {dummyOrders.map((order, idx) => {
              const cls = statusConfig[order.status]?.cls || 'badge-blue';
              return (
                <motion.tr
                  key={order.id}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.25, delay: idx * 0.05 }}
                >
                  <td style={{ fontWeight: 600, color: '#a855f7' }}>{order.id}</td>
                  <td>{order.customer}</td>
                  <td style={{ color: 'var(--color-text-secondary)' }}>{order.date}</td>
                  <td style={{ fontWeight: 600 }}>{formatPrice(order.total)}</td>
                  <td>
                    <span className={`badge ${cls}`}>{order.status}</span>
                  </td>
                  <td style={{ textAlign: 'right' }}>
                    <button className="btn-secondary" style={{ padding: '6px 10px', borderRadius: 8, fontSize: 12 }}>
                      <Eye size={13} style={{ marginRight: 4 }} /> View
                    </button>
                  </td>
                </motion.tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </motion.div>
  );
};

export default OrdersPage;
