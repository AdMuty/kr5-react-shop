const PRODUCTS_URL = `${import.meta.env.BASE_URL}products.json`

async function requestJson(url, options) {
  const response = await fetch(url, options)
  if (!response.ok) throw new Error(`Ошибка HTTP ${response.status}`)
  return response.json()
}

export async function getProducts(options = {}) {
  const products = await requestJson(PRODUCTS_URL, options)
  if (!Array.isArray(products) || !products.every(product =>
    Number.isInteger(product?.id) && typeof product.title === 'string' &&
    Number.isFinite(product.price) && Number.isFinite(product.rating) &&
    typeof product.isAvailable === 'boolean' && typeof product.description === 'string'
  )) {
    throw new Error('Некорректный формат каталога')
  }
  return products.map(product => ({
    ...product,
    detailImage: product.detailImage ? import.meta.env.BASE_URL + product.detailImage : undefined,
    image: product.image?.startsWith('/images/')
      ? import.meta.env.BASE_URL + product.image.slice(1)
      : product.image,
  }))
}

export async function getProductById(productId, options = {}) {
  const id = Number(productId)
  if (!Number.isInteger(id) || String(id) !== String(productId)) return null
  const products = await getProducts(options)
  return products.find(product => product.id === id) ?? null
}
