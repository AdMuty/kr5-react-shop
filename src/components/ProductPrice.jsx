import { getFinalPrice } from '../utils/productUtils'

const priceFormat = new Intl.NumberFormat('ru-RU', {
  style: 'currency',
  currency: 'RUB',
  maximumFractionDigits: 0,
})

export default function ProductPrice({ product }) {
  return (
    <div className="price">
      <strong>{priceFormat.format(getFinalPrice(product))}</strong>
      {product.discountPercent > 0 && (
        <>
          <del>{priceFormat.format(product.price)}</del>
          <span>−{product.discountPercent}%</span>
        </>
      )}
    </div>
  )
}
