import { Button } from '@mui/material'
import { Link } from 'react-router-dom'
import ProductList from '../components/ProductList'
import LoadStatus from '../components/LoadStatus'
import useProducts from '../hooks/useProducts'

const advantages = [
  ['10+ лет опыта', 'Работаем с 2015 года. Знаем направления, отели и тонкости оформления документов.'],
  ['500+ отелей', 'Только проверенные отели и партнёры. Никаких сюрпризов по прилёту.'],
  ['Индивидуальный подход', 'Подбираем тур под ваш бюджет, даты и пожелания. У каждого путешествия свой маршрут.'],
  ['Поддержка 24/7', 'На связи до, во время и после поездки. Поможем с любой ситуацией.'],
  ['Оплата частями', 'Бронируйте тур сейчас — платите постепенно. Без процентов и переплат.'],
  ['15 000+ клиентов', 'Более 15 000 довольных путешественников. Многие возвращаются снова.'],
]

export default function HomePage() {
  const { data: products = [], isLoading, error, retry } = useProducts()
  const offers = products.filter(tour => tour.isAvailable && tour.discountPercent > 0)
    .sort((a, b) => b.discountPercent - a.discountPercent)
    .slice(0, 3)

  return (
    <>
      <section className="hero">
        <h1>TURIST bezgranits — Лучшее туристическое агентство Мира</h1>
        <p>TURIST bezgranits — Самое продвинутое интернациональное туристическое агентство.
          Туры по всему миру: Европа, Азия, Африка, экзотика.
          Подберём путешествие под ваш бюджет и желания.</p>
        <Button variant="contained" component={Link} to="/#popular">Перейти к турам</Button>
      </section>
      <section className="section" id="advantages">
        <h2>Почему выбирают нас</h2>
        <div className="advantages-grid">
          {advantages.map(([title, text]) => (
            <article key={title}>
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
      </section>
      <section className="section" id="popular">
        <div className="section-heading">
          <h2>Популярные туры</h2>
          <Button component={Link} to="/catalog">Весь каталог →</Button>
        </div>
        {isLoading || error ? <LoadStatus error={error} retry={retry} /> : <ProductList products={offers} />}
      </section>
      <aside className="aside-info">
        <h2>Нужна помощь с выбором?</h2>
        <p>Позвоните нам — подберём тур под ваш бюджет и пожелания за 15 минут.</p>
        <strong>+7 (495) 123-45-67</strong>
        <Button component={Link} variant="contained" to="/order">Оставить заявку</Button>
      </aside>
    </>
  )
}
