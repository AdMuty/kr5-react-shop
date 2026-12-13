import { lazy, Suspense, useEffect } from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'
import HomePage from './pages/HomePage'
import ProductPage from './pages/ProductPage'
import CartPage from './pages/CartPage'
import NotFoundPage from './pages/NotFoundPage'
import Header from './components/Header'
import CatalogPage from './pages/CatalogPage'

import './App.css'

const OrderPage = lazy(() => import('./pages/OrderPage'))

export default function App() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo(0, 0)
    const heading = document.querySelector('main h1')?.textContent
    document.title = heading ? `${heading} — TURIST bezgranits` : 'TURIST bezgranits'
  }, [pathname])

  return (
    <>
      <Header />
      <main>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/catalog" element={<CatalogPage />} />
          <Route path="/catalog/:productId" element={<ProductPage />} />
          <Route path="/cart" element={<CartPage />} />
          <Route path="/order" element={
            <Suspense fallback={<h1>Заявка на консультацию</h1>}>
              <OrderPage />
            </Suspense>
          } />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>
    </>
  )
}
