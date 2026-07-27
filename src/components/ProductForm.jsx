import { useState } from 'react'
import { validateProduct } from '../utils/validation.js'

const initialState = {
  name: '',
  category: '',
  price: '',
  quantity: '',
  status: 'active',
}

export default function ProductForm({ initialValues, onSubmit, submitLabel = 'Save Product' }) {
  const [values, setValues] = useState(() => ({ ...initialState, ...initialValues }))
  const [errors, setErrors] = useState({})

  const handleChange = (field) => (e) => {
    setValues((prev) => ({ ...prev, [field]: e.target.value }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const validationErrors = validateProduct(values)
    setErrors(validationErrors)

    if (Object.keys(validationErrors).length === 0) {
      onSubmit({
        ...values,
        price: Number(values.price),
        quantity: Number(values.quantity),
      })
    }
  }

  return (
    <form className="card form-card" onSubmit={handleSubmit} noValidate>
      <div className="form-row">
        <label htmlFor="name">Product Name</label>
        <input
          id="name"
          className={`input${errors.name ? ' has-error' : ''}`}
          type="text"
          value={values.name}
          onChange={handleChange('name')}
          placeholder="e.g. Wireless Mouse"
        />
        {errors.name && <div className="form-error">{errors.name}</div>}
      </div>

      <div className="form-row">
        <label htmlFor="category">Category</label>
        <input
          id="category"
          className={`input${errors.category ? ' has-error' : ''}`}
          type="text"
          value={values.category}
          onChange={handleChange('category')}
          placeholder="e.g. Electronics"
        />
        {errors.category && <div className="form-error">{errors.category}</div>}
      </div>

      <div className="form-grid-2">
        <div className="form-row">
          <label htmlFor="price">Price ($)</label>
          <input
            id="price"
            className={`input${errors.price ? ' has-error' : ''}`}
            type="number"
            step="0.01"
            value={values.price}
            onChange={handleChange('price')}
            placeholder="0.00"
          />
          {errors.price && <div className="form-error">{errors.price}</div>}
        </div>

        <div className="form-row">
          <label htmlFor="quantity">Quantity</label>
          <input
            id="quantity"
            className={`input${errors.quantity ? ' has-error' : ''}`}
            type="number"
            value={values.quantity}
            onChange={handleChange('quantity')}
            placeholder="0"
          />
          {errors.quantity && <div className="form-error">{errors.quantity}</div>}
        </div>
      </div>

      <div className="form-row">
        <label htmlFor="status">Status</label>
        <select
          id="status"
          className={`select${errors.status ? ' has-error' : ''}`}
          value={values.status}
          onChange={handleChange('status')}
        >
          <option value="active">Active</option>
          <option value="inactive">Inactive</option>
        </select>
        {errors.status && <div className="form-error">{errors.status}</div>}
      </div>

      <div className="form-actions">
        <button type="submit" className="btn btn-primary">
          {submitLabel}
        </button>
      </div>
    </form>
  )
}