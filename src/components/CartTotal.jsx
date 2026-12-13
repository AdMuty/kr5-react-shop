import { money } from '../utils/money'

export default function CartTotal({ cart }) {
  return (
    <div className="cart-total">
      {cart.discount > 0 && <>
        <p>Стоимость туров <span>{money.format(cart.subtotal)}</span></p>
        <p>Скидка 10% <span>−{money.format(cart.discount)}</span></p>
      </>}
      <p className="grand-total">Итого <strong>{money.format(cart.total)}</strong></p>
    </div>
  )
}
