import { useState } from 'react'
import CatalogControls from '../components/CatalogControls'
import ProductList from '../components/ProductList'
import { products } from '../data/products'
import { getPreparedProducts } from '../utils/productUtils'

export default function CatalogPage() {
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [sortType, setSortType] = useState('default')
  const [addedCount, setAddedCount] = useState(0)

  const visibleProducts = getPreparedProducts(products, searchQuery, selectedCategory, sortType)

  function handleAddToCart(product) {
    console.log(`Добавлен тур: ${product.title}`)
    setAddedCount(count => count + 1)
  }

  return (
    <section id="catalog" aria-labelledby="products-title">
      <div className="catalog-heading">
        <h2 id="products-title">Каталог туров</h2>
        <div className="catalog-counts" role="status">
          <span>Найдено туров: <strong>{visibleProducts.length}</strong></span>
          <span>Добавлено: <strong>{addedCount}</strong></span>
        </div>
      </div>
      <CatalogControls
        searchQuery={searchQuery}
        selectedCategory={selectedCategory}
        sortType={sortType}
        onSearchChange={setSearchQuery}
        onCategoryChange={setSelectedCategory}
        onSortChange={setSortType}
      />
      <ProductList products={visibleProducts} onAddToCart={handleAddToCart} />
    </section>
  )
}
