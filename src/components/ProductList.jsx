import ProductCard from './ProductCard'

export default function ProductList({ products, onAddToCart }) {
  if (!products.length) {
    return <p>По выбранным условиям туры не найдены. Измените запрос или выберите другой регион.</p>
  }

  return (
    <div className="products-grid">
      {products.map(product => (
        <ProductCard key={product.id} product={product} onAddToCart={onAddToCart} />
      ))}
    </div>
  )
}
