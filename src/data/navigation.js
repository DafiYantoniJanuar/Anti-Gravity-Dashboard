/**
 * Dummy navigation items for the sidebar.
 * Using lucide-react icon names (resolved in Sidebar component).
 */
export const navItems = [
  { id: 'dashboard', label: 'Dashboard',  icon: 'LayoutDashboard' },
  { id: 'products',  label: 'Products',   icon: 'Package' },
  { id: 'orders',    label: 'Orders',     icon: 'ShoppingCart' },
  { id: 'users',     label: 'Users',      icon: 'Users' },
  { id: 'analytics', label: 'Analytics',  icon: 'BarChart3' },
  { id: 'settings',  label: 'Settings',   icon: 'Settings' },
];

/** Dummy user profile. */
export const dummyUser = {
  name: 'Alex Nova',
  role: 'Super Admin',
  avatar: null, // will use initials fallback
};
