import { Link, useParams } from 'react-router-dom'
import ProductPrice from '../components/ProductPrice'
import { products, regions } from '../data/products'

export default function ProductPage() {
  const { productId } = useParams()
  const id = Number(productId)
  const product = products.find(item => item.id === id && String(id) === productId)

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
