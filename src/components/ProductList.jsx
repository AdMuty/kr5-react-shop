import { Alert } from '@mui/material'
import ProductCard from './ProductCard'

export default function ProductList({ products, onAddToCart }) {
  if (!products.length) {
    return <Alert severity="info">По выбранным условиям туры не найдены. Измените запрос или выберите другой регион.</Alert>
  }

  return (
    <div className="products-grid">
      {products.map(product => (
        <ProductCard key={product.id} product={product} onAddToCart={onAddToCart} />
      ))}
    </div>
  )
}
