import Header from './components/Header'
import ProductList from './components/ProductList'
import { products } from './data/products'
import './App.css'

export default function App() {
  return (
    <>
      <Header />
      <main>
        <ProductList products={products} />
      </main>
    </>
  )
}
