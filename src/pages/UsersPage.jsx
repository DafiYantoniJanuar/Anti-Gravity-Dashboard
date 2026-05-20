import { motion } from 'framer-motion';
import { Users, Mail, Phone, Shield } from 'lucide-react';

const dummyUsers = [
  { id: 1, name: 'Alex Nova', role: 'Super Admin', email: 'alex@antigravity.io', status: 'Active' },
  { id: 2, name: 'Sarah Connor', role: 'Manager', email: 'sarah@antigravity.io', status: 'Active' },
  { id: 3, name: 'Michael Chen', role: 'Editor', email: 'michael@antigravity.io', status: 'Offline' },
  { id: 4, name: 'Emma Wilson', role: 'User', email: 'emma@gmail.com', status: 'Active' },
  { id: 5, name: 'David Smith', role: 'User', email: 'david@gmail.com', status: 'Banned' },
  { id: 6, name: 'Jessica Lee', role: 'User', email: 'jessica@yahoo.com', status: 'Active' },
];

const UsersPage = () => {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h2 style={{ fontSize: 22, fontWeight: 800, color: 'var(--color-text-primary)' }}>User Management</h2>
          <p style={{ fontSize: 14, color: 'var(--color-text-secondary)' }}>Manage your team and customers</p>
        </div>
        <button className="btn-primary">
          <Users size={16} /> Add User
        </button>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: 16 }}>
        {dummyUsers.map((user, idx) => (
          <motion.div
            key={user.id}
            className="glass-card"
            style={{ padding: 20, display: 'flex', flexDirection: 'column', gap: 16 }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: idx * 0.05 }}
            whileHover={{ y: -4 }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <div style={{
                width: 48, height: 48, borderRadius: 12,
                background: 'linear-gradient(135deg, #7c3aed, #06b6d4)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: 18, fontWeight: 700, color: '#fff'
              }}>
                {user.name.split(' ').map(n => n[0]).join('')}
              </div>
              <div style={{ flex: 1 }}>
                <h3 style={{ fontSize: 15, fontWeight: 700, color: 'var(--color-text-primary)' }}>{user.name}</h3>
                <p style={{ fontSize: 12, color: 'var(--color-text-secondary)' }}>{user.role}</p>
              </div>
              <span className={`badge ${user.status === 'Active' ? 'badge-green' : user.status === 'Banned' ? 'badge-red' : 'badge-yellow'}`}>
                {user.status}
              </span>
            </div>

            <div className="divider"></div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 13, color: 'var(--color-text-secondary)' }}>
                <Mail size={14} /> {user.email}
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 13, color: 'var(--color-text-secondary)' }}>
                <Shield size={14} /> Role: <strong style={{ color: 'var(--color-text-primary)' }}>{user.role}</strong>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default UsersPage;
