import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { loadProducts, saveProducts, generateId } from '../utils/storage'

const ProductContext = createContext(null)

export function ProductProvider({ children }) {
  const [products, setProducts] = useState(() => loadProducts())

  useEffect(() => {
    saveProducts(products)
  }, [products])

  const addProduct = (product) => {
    const newProduct = { ...product, id: generateId() }
    setProducts((prev) => [newProduct, ...prev])
    return newProduct
  }

  const updateProduct = (id, updates) => {
    setProducts((prev) => prev.map((p) => (p.id === id ? { ...p, ...updates } : p)))
  }

  const deleteProduct = (id) => {
    setProducts((prev) => prev.filter((p) => p.id !== id))
  }

  const getProduct = (id) => products.find((p) => p.id === id)

  const categories = useMemo(() => {
    const set = new Set(products.map((p) => p.category).filter(Boolean))
    return Array.from(set).sort()
  }, [products])

  const stats = useMemo(() => {
    const totalProducts = products.length
    const totalStock = products.reduce((sum, p) => sum + Number(p.quantity || 0), 0)
    const totalValue = products.reduce(
      (sum, p) => sum + Number(p.quantity || 0) * Number(p.price || 0),
      0
    )
    const lowStock = products.filter((p) => Number(p.quantity) <= 10 && Number(p.quantity) > 0).length
    const outOfStock = products.filter((p) => Number(p.quantity) === 0).length
    const active = products.filter((p) => p.status === 'active').length

    return { totalProducts, totalStock, totalValue, lowStock, outOfStock, active }
  }, [products])

  const value = {
    products,
    categories,
    stats,
    addProduct,
    updateProduct,
    deleteProduct,
    getProduct,
  }

  return <ProductContext.Provider value={value}>{children}</ProductContext.Provider>
}

export function useProducts() {
  const ctx = useContext(ProductContext)
  if (!ctx) {
    throw new Error('useProducts must be used within a ProductProvider')
  }
  return ctx
}