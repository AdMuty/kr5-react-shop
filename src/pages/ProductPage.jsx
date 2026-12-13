import { Link, useParams } from 'react-router-dom'
import ProductPrice from '../components/ProductPrice'
import { useEffect } from 'react'
import { regions } from '../data/regions'
import useProducts from '../hooks/useProducts'
import LoadStatus from '../components/LoadStatus'

export default function ProductPage() {
  const { productId } = useParams()
  const { data: product, isLoading, error, retry } = useProducts(productId)

  useEffect(() => {
    if (!isLoading) {
      const title = error ? 'Ошибка загрузки' : product?.title ?? 'Тур не найден'
      document.title = `${title} — TURIST bezgranits`
    }
  }, [product, isLoading, error])

  if (isLoading || error) {
    return (
      <section className="product-page">
        <Link className="order-link" to="/catalog">← Назад в каталог</Link>
        <h1 className="catalog-heading">Информация о туре</h1>
        <LoadStatus error={error} retry={retry} />
      </section>
    )
  }

  if (!product) {
    return (
      <section className="info-page">
        <h1>Тур не найден</h1>
        <Link className="button-link" to="/catalog">Вернуться в каталог</Link>
      </section>
    )
  }

  return (
    <section className="product-page">
      <Link className="order-link" to="/catalog">← Назад в каталог</Link>
      <article className="product-details">
        <img src={product.image} alt={product.title} />
        <div>
          <p>{regions[product.category]} · Рейтинг {product.rating.toLocaleString('ru-RU')} из 5</p>
          <h1>{product.title}</h1>
          <p>{product.description}</p>
          <ProductPrice product={product} />
          {product.isAvailable ? (
            <>
              <strong className="available">Есть места</strong>
              <Link className="button-link" to="/order">Оставить заявку</Link>
            </>
          ) : (
            <strong className="sold-out">Мест нет</strong>
          )}
        </div>
      </article>
    </section>
  )
}
