import { getProducts } from './productsApi'
import { calculateCart } from '../utils/cart'

export async function prepareOrder(cart, promo, signal) {
  if (cart) {
    const products = await getProducts({ signal, cache: 'no-store' })
    const latest = calculateCart(cart.rows, products, promo)
    if (!latest.canOrder || latest.rows.some((row, i) =>
      row.price !== cart.rows[i].price || row.product.title !== cart.rows[i].product.title
    )) {
      return { changed: true }
    }
  }
  // Учебная задержка без отправки контактных данных.
  await new Promise(resolve => setTimeout(resolve, 650))
  return { changed: false }
}
