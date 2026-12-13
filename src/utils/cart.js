import { getFinalPrice } from './productUtils.js'

export const promoCode = 'TRAVEL10'
export const maxGuests = 99
const validId = id => Number.isSafeInteger(id) && id > 0

export function restoreShop(saved) {
  const items = []
  if (Array.isArray(saved?.items)) {
    for (const item of saved.items) {
      if (validId(item?.id) && Number.isInteger(item.quantity) &&
          item.quantity > 0 && item.quantity <= maxGuests && !items.some(row => row.id === item.id)) {
        items.push({ id: item.id, quantity: item.quantity })
      }
    }
  }
  const favorites = Array.isArray(saved?.favorites) ? [...new Set(saved.favorites.filter(validId))] : []
  return { items, favorites, promo: items.length && saved?.promo === promoCode ? promoCode : '' }
}

export function updateQuantity(shop, id, delta) {
  const item = shop.items.find(row => row.id === id)
  const quantity = (item?.quantity ?? 0) + delta
  if (quantity > maxGuests || quantity < 0) return shop
  let items = shop.items.filter(row => row.id !== id)
  if (quantity > 0) {
    items = item ? shop.items.map(row => row.id === id ? { id, quantity } : row)
      : [...shop.items, { id, quantity }]
  }
  return { ...shop, items, promo: items.length ? shop.promo : '' }
}

export function calculateCart(items, products, promo) {
  const rows = items.map(({ id, quantity }) => {
    const product = products.find(tour => tour.id === id)
    const price = product?.isAvailable ? getFinalPrice(product) : 0
    return { id, product, quantity, price, amount: price * quantity }
  })
  const subtotal = rows.reduce((sum, row) => sum + row.amount, 0)
  const discount = promo === promoCode ? Math.round(subtotal * 0.1) : 0
  const canOrder = rows.length > 0 && rows.every(row => row.product?.isAvailable)
  return { rows, subtotal, discount, total: subtotal - discount, canOrder }
}
