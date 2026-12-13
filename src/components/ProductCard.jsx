const priceFormat = new Intl.NumberFormat('ru-RU', {
  style: 'currency',
  currency: 'RUB',
  maximumFractionDigits: 0,
})

export default function ProductCard({ product }) {
  const { title, image, description, price, discountPercent, rating, isAvailable } = product
  const finalPrice = Math.round(price * (100 - discountPercent) / 100)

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
        <div className="price">
          <strong>{priceFormat.format(finalPrice)}</strong>
          {discountPercent > 0 && (
            <>
              <del>{priceFormat.format(price)}</del>
              <span>−{discountPercent}%</span>
            </>
          )}
        </div>
      </div>
    </article>
  )
}
