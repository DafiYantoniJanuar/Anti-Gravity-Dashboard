import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  LayoutDashboard,
  Package,
  ShoppingCart,
  Users,
  BarChart3,
  Settings,
  Zap,
  X,
  ChevronRight,
} from 'lucide-react';
import { navItems, dummyUser } from '../data/navigation';

/**
 * Sidebar — responsive collapsible navigation.
 * Props:
 *  - activePage  : string (current page id)
 *  - onNavigate  : (pageId) => void
 *  - isOpen      : boolean (mobile overlay open state)
 *  - onClose     : () => void
 */

// Map icon name strings → lucide components
const iconMap = {
  LayoutDashboard,
  Package,
  ShoppingCart,
  Users,
  BarChart3,
  Settings,
};

const Sidebar = ({ activePage, onNavigate, isOpen, onClose }) => {
  return (
    <>
      {/* ── Mobile overlay backdrop ── */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            key="backdrop"
            className="fixed inset-0 z-40 md:hidden"
            style={{ background: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(4px)' }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />
        )}
      </AnimatePresence>

      {/* ── Sidebar panel ── */}
      <motion.aside
        className="sidebar"
        style={{
          width: 240,
          height: '100vh',
          display: 'flex',
          flexDirection: 'column',
          position: 'fixed',
          top: 0,
          left: 0,
          zIndex: 50,
          overflowY: 'auto',
          overflowX: 'hidden',
        }}
        initial={false}
        animate={{ x: isOpen || window.innerWidth >= 768 ? 0 : -240 }}
        transition={{ type: 'spring', stiffness: 300, damping: 30 }}
      >
        {/* ── Logo ── */}
        <div style={{ padding: '28px 20px 20px', borderBottom: '1px solid var(--glass-border)' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <div
                style={{
                  width: 38,
                  height: 38,
                  borderRadius: 12,
                  background: 'linear-gradient(135deg, #7c3aed, #2563eb)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  boxShadow: '0 6px 20px rgba(124,58,237,0.5)',
                  flexShrink: 0,
                }}
              >
                <Zap size={18} color="#fff" strokeWidth={2.5} />
              </div>
              <div>
                <div style={{ fontSize: 13, fontWeight: 800, color: 'var(--color-text-primary)', letterSpacing: '-0.02em' }}>
                  Anti<span className="text-gradient">Gravity</span>
                </div>
                <div style={{ fontSize: 10, color: 'var(--color-text-secondary)', letterSpacing: '0.06em', textTransform: 'uppercase' }}>
                  Dashboard
                </div>
              </div>
            </div>

            {/* Close button — mobile only */}
            <button
              onClick={onClose}
              className="btn-secondary md:hidden"
              style={{ padding: '6px', borderRadius: 8 }}
              aria-label="Close sidebar"
            >
              <X size={16} />
            </button>
          </div>
        </div>

        {/* ── Navigation items ── */}
        <nav style={{ flex: 1, padding: '16px 12px', display: 'flex', flexDirection: 'column', gap: 4 }}>
          <div style={{ fontSize: 10, fontWeight: 700, color: 'var(--color-text-secondary)', letterSpacing: '0.1em', textTransform: 'uppercase', padding: '4px 8px 10px' }}>
            Main Menu
          </div>

          {navItems.map((item) => {
            const Icon = iconMap[item.icon];
            const active = activePage === item.id;
            return (
              <motion.button
                key={item.id}
                className={`nav-item ${active ? 'active' : ''}`}
                onClick={() => { onNavigate(item.id); onClose(); }}
                whileTap={{ scale: 0.97 }}
                style={{ width: '100%', border: active ? undefined : 'none', background: 'none', textAlign: 'left', cursor: 'pointer' }}
                aria-label={`Navigate to ${item.label}`}
              >
                <Icon size={18} strokeWidth={active ? 2.5 : 2} />
                <span style={{ flex: 1 }}>{item.label}</span>
                {active && <ChevronRight size={14} style={{ opacity: 0.6 }} />}
              </motion.button>
            );
          })}
        </nav>

        {/* ── User profile block ── */}
        <div
          style={{
            margin: '0 12px 20px',
            padding: '14px',
            borderRadius: 14,
            background: 'rgba(124,58,237,0.08)',
            border: '1px solid rgba(124,58,237,0.2)',
            display: 'flex',
            alignItems: 'center',
            gap: 10,
          }}
        >
          {/* Avatar — initials */}
          <div
            style={{
              width: 36,
              height: 36,
              borderRadius: 10,
              background: 'linear-gradient(135deg, #7c3aed, #06b6d4)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: 13,
              fontWeight: 700,
              color: '#fff',
              flexShrink: 0,
            }}
          >
            {dummyUser.name.split(' ').map((n) => n[0]).join('')}
          </div>
          <div style={{ overflow: 'hidden' }}>
            <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--color-text-primary)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
              {dummyUser.name}
            </div>
            <div style={{ fontSize: 11, color: 'var(--color-text-secondary)' }}>{dummyUser.role}</div>
          </div>
        </div>
      </motion.aside>
    </>
  );
};

export default Sidebar;
