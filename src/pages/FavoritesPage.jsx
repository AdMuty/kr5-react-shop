import { Link } from 'react-router-dom'
import { Button } from '@mui/material'
import useShop from '../hooks/useShop'
import useProducts from '../hooks/useProducts'
import LoadStatus from '../components/LoadStatus'
import ProductList from '../components/ProductList'

export default function FavoritesPage() {
  const { favorites } = useShop()
  const { data = [], isLoading, error, retry } = useProducts()
  const selected = data.filter(tour => favorites.includes(tour.id))
  return (
    <section>
      <h1 className="catalog-heading">Избранное</h1>
      {isLoading || error ? <LoadStatus error={error} retry={retry} /> :
        selected.length ? <ProductList products={selected} /> : (
          <div className="info-page">
            <p>Нажмите на сердце в карточке, чтобы сохранить тур.</p>
            <Button component={Link} to="/catalog" variant="contained">Выбрать туры</Button>
          </div>
        )}
    </section>
  )
}
