import { Button } from '@mui/material'
import { Link } from 'react-router-dom'
import ProductList from '../components/ProductList'
import LoadStatus from '../components/LoadStatus'
import useProducts from '../hooks/useProducts'

export default function HomePage() {
  const { data: products = [], isLoading, error, retry } = useProducts()
  const offers = products.filter(tour => tour.isAvailable && tour.discountPercent > 0)
    .sort((a, b) => b.discountPercent - a.discountPercent)
    .slice(0, 3)

  return (
    <>
      <section className="hero">
        <h1>Куда отправимся?</h1>
        <p>От улиц Парижа до пляжей Бали</p>
        <Button variant="contained" component={Link} to="/catalog">Смотреть туры →</Button>
      </section>
      <section>
        <h2 className="catalog-heading">Туры со скидкой</h2>
        {isLoading || error ? (
          <LoadStatus error={error} retry={retry} />
        ) : <ProductList products={offers} />}
      </section>
    </>
  )
}
