import { Link } from 'react-router-dom'
import { lazy, Suspense, useState } from 'react'
import useShop from '../hooks/useShop'
import ProductList from '../components/ProductList'
import LoadStatus from '../components/LoadStatus'
import useProducts from '../hooks/useProducts'
import { getPreparedProducts, getFinalPrice } from '../utils/productUtils'

const CatalogControls = lazy(() => import('../components/CatalogControls'))


export default function CatalogPage() {
  const { data: products = [], isLoading, error, retry } = useProducts()
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [sortType, setSortType] = useState('default')
  const [range, setRange] = useState({ min: '', max: '' })
  const [expanded, setExpanded] = useState(false)
  const { count } = useShop()
  const visibleProducts = getPreparedProducts(products, searchQuery, selectedCategory, sortType)
    .filter(tour => getFinalPrice(tour) >= Number(range.min) &&
      (range.max === '' || getFinalPrice(tour) <= Number(range.max)))

  return (
    <section id="catalog" aria-labelledby="products-title">
      <div className="catalog-heading">
        <h1 id="products-title">Каталог туров</h1>
        <div className="catalog-counts" role="status">
          <span>Найдено туров: <strong>{isLoading || error ? '—' : visibleProducts.length}</strong></span>
          <span>В корзине: <strong>{count}</strong></span>
        </div>
        <Link className="order-link" to="/order">Оставить заявку →</Link>
      </div>
      <div className="catalog-layout">
        <aside className="filters">
          <button type="button" className="filter-toggle" aria-expanded={expanded}
            aria-controls="filters" onClick={() => setExpanded(!expanded)}>
            {expanded ? 'Скрыть фильтры' : 'Показать фильтры'}
          </button>
          <div id="filters" className={expanded ? 'expanded' : ''}>
            <Suspense fallback={<p role="status">Загружаем фильтры…</p>}>
              <CatalogControls
                searchQuery={searchQuery}
                selectedCategory={selectedCategory}
                sortType={sortType}
                range={range}
                onRangeChange={setRange}
                onSearchChange={setSearchQuery}
                onCategoryChange={setSelectedCategory}
                onSortChange={setSortType}
              />
            </Suspense>
          </div>
        </aside>
        {isLoading || error ? (
          <LoadStatus error={error} retry={retry} />
        ) : (
          <ProductList products={visibleProducts} />
        )}
      </div>
    </section>
  )
}
