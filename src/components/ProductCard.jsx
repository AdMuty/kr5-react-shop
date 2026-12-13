import { Link } from 'react-router-dom'
import ProductPrice from './ProductPrice'

export default function ProductCard({ product, onAddToCart }) {
  const { id, title, image, description, rating, isAvailable } = product

  return (
    <article className="product-card">
      {image && <img src={image} alt={title} />}
      <div className="card-body">
        <div className="card-meta">
          <span className={isAvailable ? 'available' : 'sold-out'}>
            {isAvailable ? 'Есть места' : 'Мест нет'}
          </span>
          <span aria-label={`Рейтинг ${rating} из 5`} role="img">
            <span className="star">★</span> {rating.toLocaleString('ru-RU')}
          </span>
        </div>
        <h3>{title}</h3>
        <p>{description}</p>
        <ProductPrice product={product} />
        <div className="card-actions">
          <Link to={`/catalog/${id}`} aria-label={`Подробнее: ${title}`}>Подробнее</Link>
          {onAddToCart && (
            <button
              type="button"
              disabled={!isAvailable}
              aria-label={isAvailable ? `Добавить: ${title}` : `Нет мест: ${title}`}
              onClick={() => onAddToCart(product)}
            >
              {isAvailable ? 'Добавить' : 'Нет мест'}
            </button>
          )}
        </div>
      </div>
    </article>
  )
}
