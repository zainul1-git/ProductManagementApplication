import { useNavigate } from 'react-router-dom'
import { useProducts } from '../context/ProductContext.jsx'
import ProductForm from '../components/ProductForm.jsx'

export default function AddProduct() {
  const { addProduct } = useProducts()
  const navigate = useNavigate()

  const handleSubmit = (values) => {
    addProduct(values)
    navigate('/products')
  }

  return (
    <div>
      <div className="page-header">
        <div>
          <span className="eyebrow">Inventory</span>
          <h1>Add Product</h1>
          <div className="page-sub">Add a new item to your inventory.</div>
        </div>
      </div>
      <ProductForm onSubmit={handleSubmit} submitLabel="Add Product" />
    </div>
  )
}