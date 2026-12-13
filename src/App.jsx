import FavoritesPage from './pages/FavoritesPage'
import { lazy, Suspense, useEffect } from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'
import HomePage from './pages/HomePage'
import ProductPage from './pages/ProductPage'
import NotFoundPage from './pages/NotFoundPage'
import Header from './components/Header'
import Footer from './components/Footer'
import ContactsPage from './pages/ContactsPage'
import CatalogPage from './pages/CatalogPage'

import './App.css'

const OrderPage = lazy(() => import('./pages/OrderPage'))
const CartPage = lazy(() => import('./pages/CartPage'))

export default function App() {
  const { pathname, search, hash, key } = useLocation()
  useEffect(() => {
    const target = hash && document.getElementById(hash.slice(1))
    if (target) target.scrollIntoView()
    else window.scrollTo(0, 0)
    const heading = document.querySelector('main h1')?.textContent
    document.title = heading ? `${heading} — TURIST bezgranits` : 'TURIST bezgranits'
  }, [pathname, search, hash, key])

  return (
    <>
      <a className="skip-link" href="#main-content">Перейти к содержимому</a>
      <Header key={pathname} />
      <main id="main-content" tabIndex={-1}>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/catalog" element={<CatalogPage />} />
          <Route path="/catalog/:productId" element={<ProductPage />} />
          <Route path="/favorites" element={<FavoritesPage />} />
          <Route path="/contacts" element={<ContactsPage />} />
          <Route path="/cart" element={
            <Suspense fallback={<h1>Корзина</h1>}>
              <CartPage />
            </Suspense>
          } />
          <Route path="/order" element={
            <Suspense fallback={<h1>Заявка на консультацию</h1>}>
              <OrderPage key={search} />
            </Suspense>
          } />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>
      <Footer />
    </>
  )
}
