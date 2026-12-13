import Header from './components/Header'
import CatalogPage from './pages/CatalogPage'
import OrderPage from './pages/OrderPage'
import './App.css'

export default function App() {
  return (
    <>
      <Header />
      <main>
        <CatalogPage />
        <OrderPage />
      </main>
    </>
  )
}
