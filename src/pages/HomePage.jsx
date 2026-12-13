import { Link } from 'react-router-dom'
import ProductList from '../components/ProductList'
import { products } from '../data/products'

export default function HomePage() {
  const offers = products.filter(tour => tour.isAvailable && tour.discountPercent > 0)
    .sort((a, b) => b.discountPercent - a.discountPercent)
    .slice(0, 3)

  return (
    <>
      <section className="hero">
        <h1>Куда отправимся?</h1>
        <p>От улиц Парижа до пляжей Бали</p>
        <Link className="button-link" to="/catalog">Смотреть туры →</Link>
      </section>
      <section>
        <h2 className="catalog-heading">Туры со скидкой</h2>
        <ProductList products={offers} />
      </section>
    </>
  )
}
