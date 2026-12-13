import useShop from '../hooks/useShop'
import { Button } from '@mui/material'
import { Link, useParams } from 'react-router-dom'
import ProductPrice from '../components/ProductPrice'
import { useEffect } from 'react'
import { regions } from '../data/regions'
import useProducts from '../hooks/useProducts'
import LoadStatus from '../components/LoadStatus'

export default function ProductPage() {
  const { add } = useShop()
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
        <Button variant="contained" component={Link} to="/catalog">Вернуться в каталог</Button>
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
              <Button variant="contained" onClick={() => add(product)}>В корзину</Button>
              <Button component={Link} to={`/order?tour=${product.id}`}>Оставить заявку</Button>
            </>
          ) : (
            <strong className="sold-out">Мест нет</strong>
          )}
        </div>
      </article>
      {product.overview && (
        <section className="section tour-program">
          <div className="tour-intro">
            <img src={product.detailImage} alt={product.detailImageAlt} />
            <div>
              <h2>{product.country}</h2>
              <p>{product.overview}</p>
              <p><strong>Формат тура:</strong> {product.travelStyle}</p>
              <p><strong>Проживание:</strong> {product.accommodation}</p>
              <p><strong>Питание:</strong> {product.meals}</p>
            </div>
          </div>
          <h2>Программа поездки</h2>
          <ul>{product.program.map(day => <li key={day}>{day}</li>)}</ul>
          <div className="tour-costs">
            <div>
              <h3>В стоимость входит</h3>
              <ul>{product.included.map(line => <li key={line}>{line}</li>)}</ul>
            </div>
            <div>
              <h3>Оплачивается отдельно</h3>
              <ul>{product.notIncluded.map(line => <li key={line}>{line}</li>)}</ul>
            </div>
          </div>
        </section>
      )}
    </section>
  )
}
