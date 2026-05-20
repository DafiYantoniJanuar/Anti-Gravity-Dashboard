import { useState, useEffect, useCallback } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

// ── Components ──────────────────────────────────────────────
import Sidebar        from './components/Sidebar';
import Navbar         from './components/Navbar';
import FloatingOrbs   from './components/FloatingOrbs';
import LoadingSkeleton from './components/LoadingSkeleton';

// ── Pages ───────────────────────────────────────────────────
import DashboardPage  from './pages/DashboardPage';
import ProductsPage   from './pages/ProductsPage';
import OrdersPage     from './pages/OrdersPage';
import UsersPage      from './pages/UsersPage';
import AnalyticsPage  from './pages/AnalyticsPage';
import SettingsPage   from './pages/SettingsPage';
import PlaceholderPage from './pages/PlaceholderPage';

// ── Data ────────────────────────────────────────────────────
import { dummyProducts } from './data/products';

// ── Page title map ───────────────────────────────────────────
const PAGE_TITLES = {
  dashboard: 'Dashboard',
  products:  'Products',
  orders:    'Orders',
  users:     'Users',
  analytics: 'Analytics',
  settings:  'Settings',
};

// ── Counter for generating unique product IDs ────────────────
let _nextId = dummyProducts.length + 1;
const nextId = () => _nextId++;

/**
 * App — root component.
 * Manages:
 *  - Dark mode toggle (persisted in localStorage)
 *  - Fake 1.5s loading skeleton
 *  - Page routing (local state)
 *  - Product CRUD state
 *  - Sidebar open/close (mobile)
 */
const App = () => {
  // ── Theme ────────────────────────────────────────────────
  const [isDark, setIsDark] = useState(() => {
    const stored = localStorage.getItem('ag-dark-mode');
    return stored !== null ? stored === 'true' : true; // default dark
  });

  useEffect(() => {
    document.documentElement.classList.toggle('light', !isDark);
    localStorage.setItem('ag-dark-mode', String(isDark));
  }, [isDark]);

  // ── Loading skeleton ─────────────────────────────────────
  const [isLoading, setIsLoading] = useState(true);
  useEffect(() => {
    const t = setTimeout(() => setIsLoading(false), 1500);
    return () => clearTimeout(t);
  }, []);

  // ── Page routing ─────────────────────────────────────────
  const [activePage, setActivePage] = useState('dashboard');

  // ── Sidebar (mobile) ─────────────────────────────────────
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // ── Product state ─────────────────────────────────────────
  const [products, setProducts] = useState(dummyProducts);

  const handleAddProduct = useCallback((data) => {
    setProducts((prev) => [
      { ...data, id: nextId() },
      ...prev,
    ]);
  }, []);

  const handleUpdateProduct = useCallback((id, data) => {
    setProducts((prev) =>
      prev.map((p) => (p.id === id ? { ...p, ...data } : p))
    );
  }, []);

  const handleDeleteProduct = useCallback((id) => {
    setProducts((prev) => prev.filter((p) => p.id !== id));
  }, []);

  // ── Page renderer ─────────────────────────────────────────
  const renderPage = () => {
    switch (activePage) {
      case 'dashboard':
        return <DashboardPage products={products} />;
      case 'products':
        return (
          <ProductsPage
            products={products}
            onAdd={handleAddProduct}
            onUpdate={handleUpdateProduct}
            onDelete={handleDeleteProduct}
          />
        );
      case 'orders':
        return <OrdersPage />;
      case 'users':
        return <UsersPage />;
      case 'analytics':
        return <AnalyticsPage />;
      case 'settings':
        return <SettingsPage />;
      default:
        return <PlaceholderPage title={PAGE_TITLES[activePage] ?? activePage} />;
    }
  };

  // ── Render ────────────────────────────────────────────────
  return (
    <div className="bg-gradient-main" style={{ position: 'relative', minHeight: '100vh' }}>
      {/* Decorative background orbs */}
      <FloatingOrbs />

      {/* Sidebar */}
      <Sidebar
        activePage={activePage}
        onNavigate={setActivePage}
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />

      {/* Main content area — offset by sidebar width on md+ */}
      <div
        style={{
          marginLeft: 'clamp(0px, 240px, 240px)',
          minHeight: '100vh',
          display: 'flex',
          flexDirection: 'column',
          position: 'relative',
          zIndex: 1,
        }}
        className="main-content"
      >
        {/* Navbar */}
        <Navbar
          isDark={isDark}
          onToggleDark={() => setIsDark((d) => !d)}
          onMenuClick={() => setSidebarOpen(true)}
          pageTitle={PAGE_TITLES[activePage] ?? activePage}
        />

        {/* Page body */}
        <main style={{ flex: 1, padding: '24px', maxWidth: 1280, width: '100%', margin: '0 auto' }}>
          <AnimatePresence mode="wait">
            {isLoading ? (
              <motion.div key="loading" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                <LoadingSkeleton />
              </motion.div>
            ) : (
              <motion.div
                key={activePage}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.3 }}
              >
                {renderPage()}
              </motion.div>
            )}
          </AnimatePresence>
        </main>

        {/* Footer */}
        <footer style={{
          padding: '16px 24px',
          textAlign: 'center',
          fontSize: 12,
          color: 'var(--color-text-secondary)',
          borderTop: '1px solid var(--color-border)',
        }}>
          Anti<span className="text-gradient">Gravity</span> Dashboard &copy; {new Date().getFullYear()} — Built with React + Vite + Framer Motion
        </footer>
      </div>

      {/* Responsive: collapse sidebar on mobile */}
      <style>{`
        @media (max-width: 767px) {
          .main-content { margin-left: 0 !important; }
        }
      `}</style>
    </div>
  );
};

export default App;
