import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Plus, Pencil, Trash2, Package, ArrowUpDown } from 'lucide-react';

/**
 * ProductTable — displays products with search, sort, and delete.
 * Props:
 *  - products  : Product[]
 *  - onDelete  : (id) => void
 *  - onEdit    : (product) => void
 */

const statusConfig = {
  active:       { label: 'Active',      cls: 'badge-green'  },
  low_stock:    { label: 'Low Stock',   cls: 'badge-yellow' },
  out_of_stock: { label: 'Out of Stock',cls: 'badge-red'    },
};

const formatPrice = (n) =>
  new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(n);

const ProductTable = ({ products, onDelete, onEdit }) => {
  const [search, setSearch]       = useState('');
  const [sortField, setSortField] = useState('name');
  const [sortAsc, setSortAsc]     = useState(true);

  // Filter
  const filtered = products.filter((p) =>
    p.name.toLowerCase().includes(search.toLowerCase()) ||
    p.category.toLowerCase().includes(search.toLowerCase())
  );

  // Sort
  const sorted = [...filtered].sort((a, b) => {
    const va = a[sortField];
    const vb = b[sortField];
    if (typeof va === 'string') return sortAsc ? va.localeCompare(vb) : vb.localeCompare(va);
    return sortAsc ? va - vb : vb - va;
  });

  const toggleSort = (field) => {
    if (sortField === field) setSortAsc(!sortAsc);
    else { setSortField(field); setSortAsc(true); }
  };

  const SortBtn = ({ field, label }) => (
    <button
      onClick={() => toggleSort(field)}
      style={{
        display: 'inline-flex', alignItems: 'center', gap: 4,
        background: 'none', border: 'none', cursor: 'pointer',
        color: sortField === field ? '#a855f7' : 'var(--color-text-secondary)',
        fontSize: 11, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em',
        padding: 0,
      }}
    >
      {label}
      <ArrowUpDown size={11} style={{ opacity: sortField === field ? 1 : 0.4 }} />
    </button>
  );

  return (
    <motion.div
      className="glass-card"
      style={{ padding: 0, overflow: 'hidden' }}
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.4 }}
    >
      {/* ── Header ── */}
      <div style={{
        padding: '20px 24px',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        flexWrap: 'wrap',
        gap: 12,
        borderBottom: '1px solid var(--color-border)',
      }}>
        <div>
          <h2 style={{ fontSize: 16, fontWeight: 700, color: 'var(--color-text-primary)' }}>
            Product Catalog
          </h2>
          <p style={{ fontSize: 13, color: 'var(--color-text-secondary)', marginTop: 2 }}>
            {sorted.length} of {products.length} products
          </p>
        </div>

        {/* Search */}
        <div style={{ position: 'relative', flex: '0 1 280px', minWidth: 180 }}>
          <Search size={15} style={{
            position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)',
            color: 'var(--color-text-secondary)', pointerEvents: 'none',
          }} />
          <input
            id="product-search"
            type="text"
            placeholder="Search products..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="form-input"
            style={{ paddingLeft: 38, height: 40, fontSize: 13 }}
            aria-label="Search products"
          />
        </div>
      </div>

      {/* ── Table ── */}
      <div style={{ overflowX: 'auto' }}>
        {sorted.length === 0 ? (
          /* ── Empty state ── */
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            style={{
              display: 'flex', flexDirection: 'column', alignItems: 'center',
              justifyContent: 'center', padding: '64px 24px', gap: 16,
            }}
          >
            <div style={{
              width: 72, height: 72, borderRadius: '50%',
              background: 'rgba(124,58,237,0.1)',
              border: '1px solid rgba(124,58,237,0.2)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>
              <Package size={30} style={{ color: '#a855f7', opacity: 0.7 }} />
            </div>
            <div style={{ textAlign: 'center' }}>
              <p style={{ fontSize: 16, fontWeight: 600, color: 'var(--color-text-primary)', marginBottom: 4 }}>
                {search ? 'No products found' : 'No products yet'}
              </p>
              <p style={{ fontSize: 13, color: 'var(--color-text-secondary)' }}>
                {search ? `No results for "${search}"` : 'Add your first product using the form above.'}
              </p>
            </div>
          </motion.div>
        ) : (
          <table className="data-table" style={{ minWidth: 640 }}>
            <thead>
              <tr>
                <th style={{ width: 40 }}>#</th>
                <th><SortBtn field="name" label="Product" /></th>
                <th><SortBtn field="category" label="Category" /></th>
                <th><SortBtn field="price" label="Price" /></th>
                <th><SortBtn field="stock" label="Stock" /></th>
                <th>Status</th>
                <th style={{ textAlign: 'right' }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              <AnimatePresence>
                {sorted.map((product, idx) => {
                  const { label, cls } = statusConfig[product.status] ?? statusConfig.active;
                  return (
                    <motion.tr
                      key={product.id}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 10, height: 0 }}
                      transition={{ duration: 0.25, delay: idx * 0.03 }}
                    >
                      <td style={{ color: 'var(--color-text-secondary)', fontSize: 12 }}>{idx + 1}</td>
                      <td>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                          {/* Product icon */}
                          <div style={{
                            width: 32, height: 32, borderRadius: 9,
                            background: 'linear-gradient(135deg, rgba(124,58,237,0.2), rgba(37,99,235,0.2))',
                            border: '1px solid rgba(124,58,237,0.25)',
                            display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
                          }}>
                            <Package size={14} style={{ color: '#a855f7' }} />
                          </div>
                          <span style={{ fontWeight: 600 }}>{product.name}</span>
                        </div>
                      </td>
                      <td>
                        <span className="badge badge-blue">{product.category}</span>
                      </td>
                      <td style={{ fontWeight: 600 }}>{formatPrice(product.price)}</td>
                      <td>
                        <span style={{ fontWeight: 600, color: product.stock === 0 ? '#f87171' : product.stock < 10 ? '#fbbf24' : 'var(--color-text-primary)' }}>
                          {product.stock}
                        </span>
                      </td>
                      <td><span className={`badge ${cls}`}>{label}</span></td>
                      <td>
                        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 6 }}>
                          <motion.button
                            whileTap={{ scale: 0.9 }}
                            onClick={() => onEdit(product)}
                            className="btn-secondary"
                            style={{ padding: '6px 10px', borderRadius: 8, fontSize: 12, gap: 4 }}
                            aria-label={`Edit ${product.name}`}
                          >
                            <Pencil size={13} /> Edit
                          </motion.button>
                          <motion.button
                            whileTap={{ scale: 0.9 }}
                            onClick={() => onDelete(product.id)}
                            style={{
                              display: 'inline-flex', alignItems: 'center', gap: 4,
                              padding: '6px 10px', borderRadius: 8, fontSize: 12,
                              background: 'rgba(239,68,68,0.08)',
                              border: '1px solid rgba(239,68,68,0.25)',
                              color: '#f87171',
                              cursor: 'pointer',
                            }}
                            aria-label={`Delete ${product.name}`}
                          >
                            <Trash2 size={13} /> Delete
                          </motion.button>
                        </div>
                      </td>
                    </motion.tr>
                  );
                })}
              </AnimatePresence>
            </tbody>
          </table>
        )}
      </div>
    </motion.div>
  );
};

export default ProductTable;
