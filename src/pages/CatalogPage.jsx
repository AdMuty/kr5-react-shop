import { Link } from 'react-router-dom'
import { lazy, Suspense, useEffect, useState } from 'react'
import { readStored, saveStored } from '../utils/storage'
import ProductList from '../components/ProductList'
import LoadStatus from '../components/LoadStatus'
import useProducts from '../hooks/useProducts'
import { getPreparedProducts } from '../utils/productUtils'

const CatalogControls = lazy(() => import('../components/CatalogControls'))
const countKey = 'kr5-react-shop-added-count'

export default function CatalogPage() {
  const { data: products = [], isLoading, error, retry } = useProducts()
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [sortType, setSortType] = useState('default')
  const [addedCount, setAddedCount] = useState(() => {
    const count = readStored(countKey)
    return Number.isSafeInteger(count) && count >= 0 ? count : 0
  })

  useEffect(() => {
    saveStored(countKey, addedCount)
  }, [addedCount])

  const visibleProducts = getPreparedProducts(products, searchQuery, selectedCategory, sortType)

  function handleAddToCart(product) {
    console.log(`Добавлен тур: ${product.title}`)
    setAddedCount(count => count + 1)
  }

  return (
    <section id="catalog" aria-labelledby="products-title">
      <div className="catalog-heading">
        <h1 id="products-title">Каталог туров</h1>
        <div className="catalog-counts" role="status">
          <span>Найдено туров: <strong>{isLoading || error ? '—' : visibleProducts.length}</strong></span>
          <span>Добавлено: <strong>{addedCount}</strong></span>
        </div>
        <Link className="order-link" to="/order">Оставить заявку →</Link>
      </div>
      <Suspense fallback={<p role="status">Загружаем фильтры…</p>}>
        <CatalogControls
          searchQuery={searchQuery}
          selectedCategory={selectedCategory}
          sortType={sortType}
          onSearchChange={setSearchQuery}
          onCategoryChange={setSelectedCategory}
          onSortChange={setSortType}
        />
      </Suspense>
      {isLoading || error ? (
        <LoadStatus error={error} retry={retry} />
      ) : (
        <ProductList products={visibleProducts} onAddToCart={handleAddToCart} />
      )}
    </section>
  )
}
