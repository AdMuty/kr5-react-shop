import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Alert, Paper, Button, Stack, TextField } from '@mui/material'
import useShop from '../hooks/useShop'
import useProducts from '../hooks/useProducts'
import LoadStatus from '../components/LoadStatus'
import CartTotal from '../components/CartTotal'
import { calculateCart, maxGuests, promoCode } from '../utils/cart'
import { money } from '../utils/money'

function PromoForm() {
  const { promo, setPromo } = useShop()
  const [code, setCode] = useState('')
  const [invalid, setInvalid] = useState(false)

  function apply(event) {
    event.preventDefault()
    if (code.trim().toUpperCase() !== promoCode) {
      setInvalid(true)
      return
    }
    setPromo(promoCode)
    setCode('')
  }

  if (promo) {
    return (
      <Alert severity="success" action={<Button onClick={() => setPromo('')}>Отменить</Button>}>
        Применён {promo}
      </Alert>
    )
  }
  return (
    <Stack component="form" onSubmit={apply} spacing={1}>
      <TextField label="Промокод" value={code} error={invalid}
        helperText={invalid ? 'Промокод не найден' : 'TRAVEL10 — ещё 10% на все туры'}
        onChange={event => { setCode(event.target.value); setInvalid(false) }} />
      <Button type="submit" variant="outlined">Применить</Button>
    </Stack>
  )
}

export default function CartPage() {
  const { items, promo, change, clear } = useShop()
  const { data = [], isLoading, error, retry } = useProducts()
  const cart = calculateCart(items, data, promo)

  if (!items.length) {
    return (
      <section className="info-page">
        <h1>Корзина пуста</h1>
        <p>Выберите тур в каталоге. Количество путешественников можно изменить здесь.</p>
        <Button component={Link} to="/catalog" variant="contained">Выбрать тур</Button>
      </section>
    )
  }

  return (
    <section>
      <h1 className="catalog-heading">Корзина</h1>
      {isLoading || error ? <LoadStatus error={error} retry={retry} /> : (
        <div className="cart-layout">
          <Stack spacing={2}>
            {cart.rows.map(({ id, product, price, quantity, amount }) => (
              <Paper key={id} component="article" elevation={0} className="cart-row">
                {product && <img src={product.image} alt="" />}
                <div>
                  <h2>{product ? <Link to={`/catalog/${id}`}>{product.title}</Link> : 'Тур снят с продажи'}</h2>
                  <p>{product?.description}</p>
                  {product?.isAvailable ? (
                    <>
                      <p>{money.format(price)} за человека</p>
                      <div className="quantity">
                        <Button aria-label="Уменьшить количество" variant="outlined" disabled={quantity === 1}
                          onClick={() => change(id, -1)}>−</Button>
                        <strong>{quantity} чел.</strong>
                        <Button aria-label="Увеличить количество" variant="outlined" disabled={quantity >= maxGuests}
                          onClick={() => change(id, 1)}>+</Button>
                        <strong>{money.format(amount)}</strong>
                      </div>
                    </>
                  ) : <Alert severity="warning">Тур недоступен. Удалите его для оформления.</Alert>}
                  <Button color="error" onClick={() => change(id, -quantity)}>Удалить</Button>
                </div>
              </Paper>
            ))}
          </Stack>
          <Paper component="aside" elevation={0} className="cart-summary">
            <PromoForm />
            <CartTotal cart={cart} />
            {cart.canOrder && <Button variant="contained" component={Link} to="/order?from=cart">Оформить заказ</Button>}
            <Button onClick={clear}>Очистить корзину</Button>
          </Paper>
        </div>
      )}
    </section>
  )
}
