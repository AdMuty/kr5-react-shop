import { Link, NavLink } from 'react-router-dom'

export default function Header() {
  return (
    <header className="site-header">
      <Link className="brand" to="/">
        <svg width="32" height="32" viewBox="0 0 32 32" fill="currentColor" aria-hidden="true">
          <path d="M2 14 30 2 19 30l-4-12 9-10-11 8z" />
        </svg>
        TURIST <span>bezgranits</span>
      </Link>
      <nav aria-label="Основная навигация">
        <NavLink to="/" end>Главная</NavLink>
        <NavLink to="/catalog">Каталог</NavLink>
        <NavLink to="/cart">Корзина</NavLink>
        <NavLink to="/order">Заявка</NavLink>
      </nav>
    </header>
  )
}
