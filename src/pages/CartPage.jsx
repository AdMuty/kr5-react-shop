import { Button } from '@mui/material'
import { Link } from 'react-router-dom'

export default function CartPage() {
  return (
    <section className="info-page">
      <h1>Корзина</h1>
      <p>Пока каталог сохраняет только количество добавлений. Список выбранных туров здесь ещё недоступен.</p>
      <Button variant="contained" component={Link} to="/catalog">Вернуться в каталог</Button>
    </section>
  )
}
