import { getFinalPrice } from '../utils/productUtils'

import { money } from '../utils/money'

export default function ProductPrice({ product }) {
  return (
    <div className="price">
      <strong>{money.format(getFinalPrice(product))}</strong>
      {product.discountPercent > 0 && (
        <>
          <del>{money.format(product.price)}</del>
          <span>−{product.discountPercent}%</span>
        </>
      )}
    </div>
  )
}
