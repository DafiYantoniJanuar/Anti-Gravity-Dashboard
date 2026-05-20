import { motion } from 'framer-motion';
import { Sun, Moon, Menu, Bell, Search } from 'lucide-react';
import { dummyUser } from '../data/navigation';

/**
 * Navbar — top bar with page title, search, notifications, dark mode toggle.
 * Props:
 *  - isDark      : boolean
 *  - onToggleDark: () => void
 *  - onMenuClick : () => void  (opens sidebar on mobile)
 *  - pageTitle   : string
 */
const Navbar = ({ isDark, onToggleDark, onMenuClick, pageTitle }) => (
  <motion.header
    initial={{ y: -20, opacity: 0 }}
    animate={{ y: 0, opacity: 1 }}
    transition={{ duration: 0.4, ease: 'easeOut' }}
    style={{
      height: 64,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: '0 24px',
      borderBottom: '1px solid var(--color-border)',
      background: 'var(--glass-bg)',
      backdropFilter: 'blur(20px)',
      WebkitBackdropFilter: 'blur(20px)',
      position: 'sticky',
      top: 0,
      zIndex: 30,
      gap: 16,
    }}
  >
    {/* ── Left: hamburger + page title ── */}
    <div style={{ display: 'flex', alignItems: 'center', gap: 14, flex: 1 }}>
      {/* Hamburger — mobile */}
      <button
        onClick={onMenuClick}
        className="btn-secondary"
        style={{ padding: 8, borderRadius: 10, flexShrink: 0 }}
        aria-label="Toggle sidebar"
      >
        <Menu size={18} />
      </button>

      <h1 style={{ fontSize: 18, fontWeight: 700, color: 'var(--color-text-primary)', letterSpacing: '-0.02em', whiteSpace: 'nowrap' }}>
        {pageTitle}
      </h1>
    </div>

    {/* ── Right: actions ── */}
    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
      {/* Dark mode toggle */}
      <motion.button
        onClick={onToggleDark}
        className="btn-secondary"
        style={{ padding: 9, borderRadius: 10, position: 'relative', overflow: 'hidden' }}
        whileTap={{ scale: 0.92 }}
        aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
      >
        <AnimatedIcon isDark={isDark} />
      </motion.button>

      {/* Notification bell */}
      <button
        className="btn-secondary"
        style={{ padding: 9, borderRadius: 10, position: 'relative' }}
        aria-label="Notifications"
      >
        <Bell size={18} />
        {/* Unread dot */}
        <span
          style={{
            position: 'absolute',
            top: 7,
            right: 7,
            width: 7,
            height: 7,
            borderRadius: '50%',
            background: '#a855f7',
            border: '1.5px solid var(--color-bg-primary)',
            boxShadow: '0 0 8px rgba(168,85,247,0.6)',
          }}
        />
      </button>

      {/* User avatar pill */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 10,
          padding: '6px 14px 6px 6px',
          borderRadius: 12,
          border: '1px solid var(--glass-border)',
          background: 'rgba(124,58,237,0.08)',
          cursor: 'pointer',
        }}
      >
        <div
          style={{
            width: 30,
            height: 30,
            borderRadius: 8,
            background: 'linear-gradient(135deg,#7c3aed,#06b6d4)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: 12,
            fontWeight: 700,
            color: '#fff',
          }}
        >
          {dummyUser.name.split(' ').map((n) => n[0]).join('')}
        </div>
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <span style={{ fontSize: 13, fontWeight: 600, color: 'var(--color-text-primary)', lineHeight: 1.2 }}>
            {dummyUser.name}
          </span>
          <span style={{ fontSize: 10, color: 'var(--color-text-secondary)' }}>
            {dummyUser.role}
          </span>
        </div>
      </div>
    </div>
  </motion.header>
);

/** Animated sun/moon icon swap. */
import { AnimatePresence } from 'framer-motion';

const AnimatedIcon = ({ isDark }) => (
  <AnimatePresence mode="wait" initial={false}>
    <motion.span
      key={isDark ? 'moon' : 'sun'}
      initial={{ rotate: -90, opacity: 0, scale: 0.5 }}
      animate={{ rotate: 0, opacity: 1, scale: 1 }}
      exit={{ rotate: 90, opacity: 0, scale: 0.5 }}
      transition={{ duration: 0.25 }}
      style={{ display: 'flex' }}
    >
      {isDark ? <Sun size={18} /> : <Moon size={18} />}
    </motion.span>
  </AnimatePresence>
);

export default Navbar;
