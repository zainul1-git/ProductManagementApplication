import { useNavigate, useParams, Link } from 'react-router-dom'
import { useProducts } from '../context/ProductContext.jsx'
import ProductForm from '../components/ProductForm.jsx'

export default function EditProduct() {
  const { id } = useParams()
  const { getProduct, updateProduct } = useProducts()
  const navigate = useNavigate()
  const product = getProduct(id)

  if (!product) {
    return (
      <div className="card empty-state">
        <div className="empty-state-icon">⚠️</div>
        <p>This product could not be found. It may have already been deleted.</p>
        <Link to="/products" className="btn btn-secondary" style={{ marginTop: 14 }}>
          Back to Products
        </Link>
      </div>
    )
  }

  const handleSubmit = (values) => {
    updateProduct(id, values)
    navigate('/products')
  }

  return (
    <div>
      <div className="page-header">
        <div>
          <span className="eyebrow">Inventory</span>
          <h1>Edit Product</h1>
          <div className="page-sub">Update details for "{product.name}".</div>
        </div>
      </div>
      <ProductForm
        initialValues={product}
        onSubmit={handleSubmit}
        submitLabel="Save Changes"
      />
    </div>
  )
}