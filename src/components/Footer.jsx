import { Link } from 'react-router-dom'
import { Fab, useScrollTrigger } from '@mui/material'

export default function Footer() {
  const scrolled = useScrollTrigger({ disableHysteresis: true, threshold: 350 })
  return (
    <footer className="site-footer">
      <nav aria-label="Разделы сайта">
        <Link to="/#advantages">Преимущества</Link>
        <Link to="/#popular">Популярные туры</Link>
        <Link to="/contacts#feedback">Обратная связь</Link>
      </nav>
      <p>© 2026 TURIST bezgranits. Учебный проект.</p>
      <p>Дисциплина: Фронтенд и бэкенд разработка</p>
      {scrolled && (
        <Fab size="small" color="primary" aria-label="Наверх" className="scroll-top"
          onClick={() => { document.getElementById('main-content').focus(); window.scrollTo(0, 0) }}>↑</Fab>
      )}
    </footer>
  )
}
