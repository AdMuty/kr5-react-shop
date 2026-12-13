export function getFinalPrice({ price, discountPercent = 0 }) {
  return Math.round(price * (100 - discountPercent) / 100)
}

export function searchProducts(products, query) {
  const text = query.trim().toLowerCase()
  return text ? products.filter(product => product.title.toLowerCase().includes(text)) : products
}

export function filterProductsByCategory(products, category) {
  if (category === 'all') return products
  return products.filter(product => product.category === category)
}

export function sortProducts(products, sortType) {
  const result = [...products]
  switch (sortType) {
    case 'price-asc':
      return result.sort((a, b) => getFinalPrice(a) - getFinalPrice(b))
    case 'price-desc':
      return result.sort((a, b) => getFinalPrice(b) - getFinalPrice(a))
    case 'title-asc':
      return result.sort((a, b) => a.title.localeCompare(b.title, 'ru'))
    default:
      return result
  }
}

export function getPreparedProducts(products, query, category, sortType) {
  const matches = searchProducts(products, query)
  const filtered = filterProductsByCategory(matches, category)
  return sortProducts(filtered, sortType)
}
