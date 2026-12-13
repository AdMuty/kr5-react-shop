export default function Header() {
  return (
    <header className="site-header">
      <div className="brand">
        <svg width="32" height="32" viewBox="0 0 32 32" fill="currentColor" aria-hidden="true">
          <path d="M2 14 30 2 19 30l-4-12 9-10-11 8z" />
        </svg>
        TURIST <span>bezgranits</span>
      </div>
      <div className="hero">
        <h1>Куда отправимся?</h1>
        <p>От улиц Парижа до пляжей Бали</p>
        <a href="#catalog">Смотреть туры ↓</a>
      </div>
    </header>
  )
}
