import { useNavigate } from 'react-router-dom'
import StatusBadge from './StatusBadge.jsx'

const GAUGE_MAX = 150

function gaugeColor(qty) {
  if (qty === 0) return 'var(--danger)'
  if (qty <= 10) return 'var(--warning)'
  return 'var(--success)'
}

export default function ProductCard({ product, onDeleteRequest }) {
  const navigate = useNavigate()
  const pct = Math.min(100, Math.round((Number(product.quantity) / GAUGE_MAX) * 100))

  return (
    <div className="card product-card">
      <div className="product-card-top">
        <div>
          <div className="product-name">{product.name}</div>
          <div className="product-category">{product.category}</div>
        </div>
        <StatusBadge status={product.status} />
      </div>

      <div className="product-price">${Number(product.price).toFixed(2)}</div>

      <div className="gauge-row">
        <div className="gauge-track">
          <div
            className="gauge-fill"
            style={{ width: `${pct}%`, background: gaugeColor(Number(product.quantity)) }}
          />
        </div>
        <span className="gauge-label">{product.quantity} in stock</span>
      </div>

      <div className="product-card-actions">
        <button
          className="btn btn-secondary btn-sm"
          onClick={() => navigate(`/products/edit/${product.id}`)}
        >
          Edit
        </button>
        <button className="btn btn-danger btn-sm" onClick={() => onDeleteRequest(product)}>
          Delete
        </button>
      </div>
    </div>
  )
}