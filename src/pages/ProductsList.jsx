import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { useProducts } from '../context/ProductContext.jsx'
import ProductCard from '../components/ProductCard.jsx'
import SearchFilter from '../components/SearchFilter.jsx'
import Pagination from '../components/Pagination.jsx'
import ConfirmDialog from '../components/ConfirmDialog.jsx'

const PAGE_SIZE = 8

export default function ProductsList() {
  const { products, categories, deleteProduct } = useProducts()
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('all')
  const [page, setPage] = useState(1)
  const [pendingDelete, setPendingDelete] = useState(null)

  const filtered = useMemo(() => {
    return products.filter((p) => {
      const matchesSearch = p.name.toLowerCase().includes(search.trim().toLowerCase())
      const matchesCategory = category === 'all' || p.category === category
      return matchesSearch && matchesCategory
    })
  }, [products, search, category])

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE))
  const currentPage = Math.min(page, totalPages)
  const paginated = filtered.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE)

  const handleSearchChange = (value) => {
    setSearch(value)
    setPage(1)
  }

  const handleCategoryChange = (value) => {
    setCategory(value)
    setPage(1)
  }

  return (
    <div>
      <div className="page-header">
        <div>
          <span className="eyebrow">Inventory</span>
          <h1>Products</h1>
          <div className="page-sub">{filtered.length} product(s) found</div>
        </div>
        <Link to="/products/add" className="btn btn-primary">
          + Add Product
        </Link>
      </div>

      <SearchFilter
        search={search}
        onSearchChange={handleSearchChange}
        category={category}
        onCategoryChange={handleCategoryChange}
        categories={categories}
      />

      {paginated.length === 0 ? (
        <div className="card empty-state">
          <div className="empty-state-icon">🔍</div>
          <p>No products match your search. Try a different name or category.</p>
        </div>
      ) : (
        <div className="product-grid">
          {paginated.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onDeleteRequest={setPendingDelete}
            />
          ))}
        </div>
      )}

      <Pagination currentPage={currentPage} totalPages={totalPages} onPageChange={setPage} />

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