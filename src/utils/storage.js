const STORAGE_KEY = 'stockpilot:products'

const seedProducts = [
  {
    id: 'p1',
    name: 'Wireless Mouse',
    category: 'Electronics',
    price: 24.99,
    quantity: 120,
    status: 'active',
  },
  {
    id: 'p2',
    name: 'Mechanical Keyboard',
    category: 'Electronics',
    price: 89.5,
    quantity: 8,
    status: 'active',
  },
  {
    id: 'p3',
    name: 'Standing Desk',
    category: 'Furniture',
    price: 349,
    quantity: 0,
    status: 'inactive',
  },
  {
    id: 'p4',
    name: 'Notebook Set',
    category: 'Stationery',
    price: 6.75,
    quantity: 300,
    status: 'active',
  },
]

export function loadProducts() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(seedProducts))
      return seedProducts
    }
    return JSON.parse(raw)
  } catch (err) {
    console.error('Failed to load products from storage', err)
    return seedProducts
  }
}

export function saveProducts(products) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(products))
  } catch (err) {
    console.error('Failed to save products to storage', err)
  }
}

export function generateId() {
  return `p${Date.now()}${Math.floor(Math.random() * 1000)}`
}