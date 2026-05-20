import { useState } from 'react';
import ProductTable from '../components/ProductTable';
import ProductForm from '../components/ProductForm';

/**
 * ProductsPage — combines the add/edit form + product table.
 * Props:
 *  - products   : Product[]
 *  - onAdd      : (product) => void
 *  - onUpdate   : (id, product) => void
 *  - onDelete   : (id) => void
 */
const ProductsPage = ({ products, onAdd, onUpdate, onDelete }) => {
  const [editingItem, setEditingItem] = useState(null);

  const handleFormSubmit = (data) => {
    if (editingItem) {
      onUpdate(editingItem.id, data);
      setEditingItem(null);
    } else {
      onAdd(data);
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
      {/* Form */}
      <ProductForm
        onSubmit={handleFormSubmit}
        editingItem={editingItem}
        onCancel={() => setEditingItem(null)}
      />

      {/* Table */}
      <ProductTable
        products={products}
        onDelete={onDelete}
        onEdit={(product) => {
          setEditingItem(product);
          // Scroll to form
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
      />
    </div>
  );
};

export default ProductsPage;
