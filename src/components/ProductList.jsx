import ProductCard from './ProductCard'

export default function ProductList({ products }) {
  return (
    <section id="catalog" aria-labelledby="products-title">
      <h2 id="products-title">Каталог туров <span>{products.length}</span></h2>
      {products.length === 0 ? (
        <p>Туры не найдены.</p>
      ) : (
        <div className="products-grid">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </section>
  )
}
