export function validateProduct(values) {
  const errors = {}

  if (!values.name || !values.name.trim()) {
    errors.name = 'Product name is required.'
  } else if (values.name.trim().length < 2) {
    errors.name = 'Product name must be at least 2 characters.'
  }

  if (!values.category || !values.category.trim()) {
    errors.category = 'Category is required.'
  }

  if (values.price === '' || values.price === null || values.price === undefined) {
    errors.price = 'Price is required.'
  } else if (Number.isNaN(Number(values.price))) {
    errors.price = 'Price must be a number.'
  } else if (Number(values.price) < 0) {
    errors.price = 'Price cannot be negative.'
  }

  if (values.quantity === '' || values.quantity === null || values.quantity === undefined) {
    errors.quantity = 'Quantity is required.'
  } else if (!Number.isInteger(Number(values.quantity))) {
    errors.quantity = 'Quantity must be a whole number.'
  } else if (Number(values.quantity) < 0) {
    errors.quantity = 'Quantity cannot be negative.'
  }

  if (!values.status) {
    errors.status = 'Status is required.'
  }

  return errors
}