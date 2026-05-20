import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, X, Save, Package } from 'lucide-react';

/**
 * ProductForm — glassmorphism card form to add / edit products.
 * Props:
 *  - onSubmit    : (product) => void
 *  - editingItem : Product | null
 *  - onCancel    : () => void
 */

const CATEGORIES = ['Electronics', 'Peripherals', 'Audio', 'Storage', 'Display', 'Accessories', 'Other'];
const STATUS_OPTIONS = [
  { value: 'active',       label: 'Active' },
  { value: 'low_stock',    label: 'Low Stock' },
  { value: 'out_of_stock', label: 'Out of Stock' },
];

const EMPTY_FORM = { name: '', price: '', stock: '', category: 'Electronics', status: 'active' };

const ProductForm = ({ onSubmit, editingItem, onCancel }) => {
  const [form, setForm]     = useState(EMPTY_FORM);
  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState(false);

  // Populate form when editing
  useEffect(() => {
    if (editingItem) {
      setForm({
        name:     editingItem.name,
        price:    String(editingItem.price),
        stock:    String(editingItem.stock),
        category: editingItem.category,
        status:   editingItem.status,
      });
    } else {
      setForm(EMPTY_FORM);
    }
    setErrors({});
    setSuccess(false);
  }, [editingItem]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: '' }));
  };

  const validate = () => {
    const errs = {};
    if (!form.name.trim())              errs.name  = 'Product name is required.';
    if (!form.price || isNaN(Number(form.price)) || Number(form.price) <= 0)
                                        errs.price = 'Enter a valid price > 0.';
    if (form.stock === '' || isNaN(Number(form.stock)) || Number(form.stock) < 0)
                                        errs.stock = 'Stock must be ≥ 0.';
    return errs;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) { setErrors(errs); return; }

    onSubmit({
      name:     form.name.trim(),
      price:    Number(form.price),
      stock:    Number(form.stock),
      category: form.category,
      status:   form.status,
    });

    if (!editingItem) {
      setForm(EMPTY_FORM);
      setSuccess(true);
      setTimeout(() => setSuccess(false), 2500);
    }
  };

  return (
    <motion.div
      className="glass-card"
      style={{ padding: 24 }}
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.3 }}
    >
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div style={{
            width: 36, height: 36, borderRadius: 10,
            background: 'linear-gradient(135deg,#7c3aed,#2563eb)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            boxShadow: '0 6px 16px rgba(124,58,237,0.4)',
          }}>
            <Package size={17} color="#fff" />
          </div>
          <div>
            <h2 style={{ fontSize: 15, fontWeight: 700, color: 'var(--color-text-primary)' }}>
              {editingItem ? 'Edit Product' : 'Add Product'}
            </h2>
            <p style={{ fontSize: 12, color: 'var(--color-text-secondary)' }}>
              {editingItem ? 'Update product details' : 'Fill in the details below'}
            </p>
          </div>
        </div>

        {editingItem && (
          <button onClick={onCancel} className="btn-secondary" style={{ padding: '6px 10px', borderRadius: 8 }} aria-label="Cancel edit">
            <X size={15} />
          </button>
        )}
      </div>

      {/* Success flash */}
      <AnimatePresence>
        {success && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            style={{
              marginBottom: 16, padding: '10px 16px', borderRadius: 10,
              background: 'rgba(16,185,129,0.12)',
              border: '1px solid rgba(16,185,129,0.3)',
              color: '#34d399', fontSize: 13, fontWeight: 600,
            }}
          >
            ✓ Product added successfully!
          </motion.div>
        )}
      </AnimatePresence>

      {/* Form */}
      <form onSubmit={handleSubmit} noValidate style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
        {/* Product name */}
        <Field label="Product Name" error={errors.name} id="prod-name">
          <input
            id="prod-name"
            name="name"
            type="text"
            placeholder="e.g. Neon Gaming Headset"
            value={form.name}
            onChange={handleChange}
            className="form-input"
          />
        </Field>

        {/* Price & Stock row */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
          <Field label="Price (IDR)" error={errors.price} id="prod-price">
            <input
              id="prod-price"
              name="price"
              type="number"
              placeholder="e.g. 1500000"
              value={form.price}
              onChange={handleChange}
              min={0}
              className="form-input"
            />
          </Field>
          <Field label="Stock" error={errors.stock} id="prod-stock">
            <input
              id="prod-stock"
              name="stock"
              type="number"
              placeholder="e.g. 25"
              value={form.stock}
              onChange={handleChange}
              min={0}
              className="form-input"
            />
          </Field>
        </div>

        {/* Category & Status row */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
          <Field label="Category" id="prod-category">
            <select
              id="prod-category"
              name="category"
              value={form.category}
              onChange={handleChange}
              className="form-input"
              style={{ appearance: 'none' }}
            >
              {CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
            </select>
          </Field>
          <Field label="Status" id="prod-status">
            <select
              id="prod-status"
              name="status"
              value={form.status}
              onChange={handleChange}
              className="form-input"
              style={{ appearance: 'none' }}
            >
              {STATUS_OPTIONS.map((s) => <option key={s.value} value={s.value}>{s.label}</option>)}
            </select>
          </Field>
        </div>

        {/* Submit */}
        <motion.button
          type="submit"
          className="btn-primary"
          style={{ marginTop: 4, justifyContent: 'center', width: '100%' }}
          whileTap={{ scale: 0.97 }}
        >
          {editingItem ? <><Save size={15} /> Update Product</> : <><Plus size={15} /> Add Product</>}
        </motion.button>
      </form>
    </motion.div>
  );
};

/** Reusable labelled field wrapper with error message. */
const Field = ({ label, error, id, children }) => (
  <div>
    <label htmlFor={id} style={{ display: 'block', fontSize: 12, fontWeight: 600, color: 'var(--color-text-secondary)', marginBottom: 6, letterSpacing: '0.02em' }}>
      {label}
    </label>
    {children}
    <AnimatePresence>
      {error && (
        <motion.p
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
          style={{ fontSize: 11, color: '#f87171', marginTop: 4, fontWeight: 500 }}
        >
          {error}
        </motion.p>
      )}
    </AnimatePresence>
  </div>
);

export default ProductForm;
