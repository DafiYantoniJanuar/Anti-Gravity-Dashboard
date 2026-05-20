/**
 * Dummy product data — used as initial state.
 * No API or database required.
 */
export const dummyProducts = [
  {
    id: 1,
    name: 'Anti-Gravity Speaker Pro',
    price: 2499000,
    stock: 42,
    category: 'Electronics',
    status: 'active',
  },
  {
    id: 2,
    name: 'Neon Holographic Keyboard',
    price: 1850000,
    stock: 17,
    category: 'Peripherals',
    status: 'active',
  },
  {
    id: 3,
    name: 'Quantum Wireless Earbuds',
    price: 3200000,
    stock: 8,
    category: 'Audio',
    status: 'low_stock',
  },
  {
    id: 4,
    name: 'Plasma Gaming Mouse X7',
    price: 950000,
    stock: 56,
    category: 'Peripherals',
    status: 'active',
  },
  {
    id: 5,
    name: 'CyberVault SSD 2TB',
    price: 1750000,
    stock: 0,
    category: 'Storage',
    status: 'out_of_stock',
  },
  {
    id: 6,
    name: 'Aurora Curved Monitor 27"',
    price: 5600000,
    stock: 12,
    category: 'Display',
    status: 'active',
  },
  {
    id: 7,
    name: 'Gravity Pad Pro Mousepad',
    price: 320000,
    stock: 3,
    category: 'Accessories',
    status: 'low_stock',
  },
];

/** Initial stats summary (auto-computed from products in the app). */
export const initialStats = {
  totalUsers: 12_847,
  totalOrders: 3_624,
  revenue: 187_560_000,
};
