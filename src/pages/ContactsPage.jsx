import { Button } from '@mui/material'
import { Link } from 'react-router-dom'

export default function ContactsPage() {
  return (
    <>
      <section className="section">
        <h1>Контакты</h1>
        <p>Телефон: +7 (900) 000-00-00</p>
        <p>Электронная почта: turist@example.com</p>
        <p>Адрес: г. Москва, Красная площадь, 5</p>
      </section>
      <section className="section">
        <h2>Как нас найти</h2>
        <iframe className="map" title="Красная площадь на карте Москвы" loading="lazy"
          src="https://yandex.ru/map-widget/v1/?ll=37.623416%2C55.753267&mode=whatshere&whatshere%5Bpoint%5D=37.623087%2C55.753273&whatshere%5Bzoom%5D=17&z=19.08" />
      </section>
      <section className="section" id="feedback">
        <h2>Обратная связь</h2>
        <Button component={Link} to="/order" variant="contained">Перейти к форме заявки</Button>
      </section>
    </>
  )
}
