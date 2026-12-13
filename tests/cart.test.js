import test from 'node:test'
import assert from 'node:assert/strict'
import { calculateCart, restoreShop, updateQuantity, maxGuests } from '../src/utils/cart.js'
import { validateOrderForm } from '../src/utils/formValidation.js'

const products = [
  { id: 1, price: 200000, discountPercent: 10, isAvailable: true },
  { id: 5, price: 120000, discountPercent: 15, isAvailable: true },
]
const items = [{ id: 1, quantity: 2 }, { id: 5, quantity: 1 }]

test('Скидка тура применяется до промокода', () => {
  const cart = calculateCart(items, products, 'TRAVEL10')
  assert.equal(cart.subtotal, 462000)
  assert.equal(cart.discount, 46200)
  assert.equal(cart.total, 415800)
  assert.equal(calculateCart(items, products, 'UNKNOWN').total, 462000)
})

test('Пустая корзина, пропавший тур и отсутствие мест блокируют оформление', () => {
  assert.equal(calculateCart([], products).canOrder, false)
  assert.equal(calculateCart(items, products.slice(0, 1)).canOrder, false)
  const tours = [products[0], { ...products[1], isAvailable: false }]
  assert.equal(calculateCart(items, tours).canOrder, false)
  assert.equal(calculateCart(items, tours).total, 360000)
})

test('Повторное добавление, удаление и сброс промокода не меняют избранное', () => {
  const initial = restoreShop({ items, favorites: [1], promo: 'TRAVEL10' })
  const updated = updateQuantity(initial, 1, 1)
  assert.equal(updated.items.length, 2)
  assert.equal(updated.items[0].quantity, 3)
  assert.equal(initial.items[0].quantity, 2)
  const empty = updateQuantity(updateQuantity(updated, 1, -3), 5, -1)
  assert.deepEqual(empty, { items: [], favorites: [1], promo: '' })
})

test('Некорректные данные и дубликаты из хранилища отбрасываются', () => {
  const saved = { items: [...items, null, items[0], { id: 7, quantity: maxGuests + 1 }],
    favorites: [1, 1, '2'], promo: 'unknown' }
  assert.deepEqual(restoreShop(saved), { items, favorites: [1], promo: '' })
  assert.equal(restoreShop(null).items.length, 0)
})

test('Форма проверяет имя и длину номера', () => {
  const form = { name: 'Анна-Мария', email: 'test@example.org', phone: '+7 (000) 000-00-00', comment: '' }
  assert.deepEqual(validateOrderForm(form), {})
  assert.ok(validateOrderForm({ ...form, name: '123' }).name)
  assert.ok(validateOrderForm({ ...form, phone: '1'.repeat(16) }).phone)
})
