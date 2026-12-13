import { Link } from 'react-router-dom'

export default function NotFoundPage() {
  return (
    <section className="info-page">
      <h1>404. Страница не найдена</h1>
      <p>Проверьте адрес или выберите направление в каталоге.</p>
      <Link className="button-link" to="/catalog">Перейти в каталог</Link>
    </section>
  )
}
