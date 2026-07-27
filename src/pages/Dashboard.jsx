import { Link } from 'react-router-dom'
import { useProducts } from '../context/ProductContext.jsx'
import ProductCard from '../components/ProductCard.jsx'
import ConfirmDialog from '../components/ConfirmDialog.jsx'
import { useState } from 'react'

export default function Dashboard() {
  const { products, stats, deleteProduct } = useProducts()
  const [pendingDelete, setPendingDelete] = useState(null)

  const recentProducts = products.slice(0, 4)

  return (
    <div>
      <div className="page-header">
        <div>
          <span className="eyebrow">Overview</span>
          <h1>Dashboard</h1>
          <div className="page-sub">A snapshot of your current inventory.</div>
        </div>
        <Link to="/products/add" className="btn btn-primary">
          + Add Product
        </Link>
      </div>

      <div className="stat-grid">
        <div className="card stat-card">
          <div className="stat-label">Total Products</div>
          <div className="stat-value">{stats.totalProducts}</div>
        </div>
        <div className="card stat-card">
          <div className="stat-label">Units in Stock</div>
          <div className="stat-value mono">{stats.totalStock}</div>
        </div>
        <div className="card stat-card">
          <div className="stat-label">Inventory Value</div>
          <div className="stat-value mono">${stats.totalValue.toFixed(2)}</div>
        </div>
        <div className="card stat-card">
          <div className="stat-label">Low Stock (≤10)</div>
          <div className="stat-value" style={{ color: 'var(--warning)' }}>
            {stats.lowStock}
          </div>
        </div>
        <div className="card stat-card">
          <div className="stat-label">Out of Stock</div>
          <div className="stat-value" style={{ color: 'var(--danger)' }}>
            {stats.outOfStock}
          </div>
        </div>
      </div>

      <div className="section-title">Recently Added</div>
      {recentProducts.length === 0 ? (
        <div className="card empty-state">
          <div className="empty-state-icon">📦</div>
          <p>No products yet. Add your first product to get started.</p>
        </div>
      ) : (
        <div className="product-grid">
          {recentProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onDeleteRequest={setPendingDelete}
            />
          ))}
        </div>
      )}

      <ConfirmDialog
        open={Boolean(pendingDelete)}
        title="Delete product?"
        message={
          pendingDelete
            ? `This will permanently remove "${pendingDelete.name}" from your inventory.`
            : ''
        }
        onCancel={() => setPendingDelete(null)}
        onConfirm={() => {
          deleteProduct(pendingDelete.id)
          setPendingDelete(null)
        }}
      />
    </div>
  )
}