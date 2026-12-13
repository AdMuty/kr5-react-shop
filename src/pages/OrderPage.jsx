import { Alert, Button, Paper, Stack, TextField, MenuItem } from '@mui/material'
import { Link, useSearchParams } from 'react-router-dom'
import useShop from '../hooks/useShop'
import useProducts from '../hooks/useProducts'
import LoadStatus from '../components/LoadStatus'
import CartTotal from '../components/CartTotal'
import { calculateCart, maxGuests } from '../utils/cart'
import { money } from '../utils/money'
import { prepareOrder } from '../api/ordersApi'
import { useEffect, useRef, useState } from 'react'
import FormField from '../components/FormField'
import { validateOrderForm } from '../utils/formValidation'
import { readStored, saveStored } from '../utils/storage'

const draftKey = 'kr5-react-shop-order-draft'
const emptyForm = { name: '', email: '', phone: '', comment: '' }

function readDraft() {
  const saved = readStored(draftKey)
  const draft = { ...emptyForm }
  for (const key of Object.keys(draft)) {
    if (typeof saved?.[key] === 'string') draft[key] = saved[key]
  }
  return draft
}

export default function OrderPage() {
  const [params] = useSearchParams()
  const fromCart = params.get('from') === 'cart'
  const { items, promo, clear } = useShop()
  const { data = [], isLoading, error, retry } = useProducts()
  const [tour, setTour] = useState(params.get('tour') || '')
  const [quantity, setQuantity] = useState('1')
  const [busy, setBusy] = useState(false)
  const [receipt, setReceipt] = useState(null)
  const [failure, setFailure] = useState('')
  const pending = useRef(null)
  useEffect(() => () => pending.current?.abort(), [])

  const validQuantity = /^\d+$/.test(quantity) && Number(quantity) >= 1 && Number(quantity) <= maxGuests
  const selected = fromCart ? items : [{ id: Number(tour), quantity: Number(quantity) }]
  const cart = fromCart || tour ? calculateCart(selected, data, fromCart ? promo : '') : null
  const blocked = isLoading || error || (cart && (!cart.canOrder || !validQuantity))
  const [formData, setFormData] = useState(readDraft)
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [message, setMessage] = useState('')
  const storageWarning = useRef(null)
  const errors = isSubmitted ? validateOrderForm(formData) : {}

  useEffect(() => {
    const hasContent = Object.values(formData).some(Boolean)
    const saved = saveStored(draftKey, hasContent ? formData : null)
    if (storageWarning.current) storageWarning.current.hidden = saved
  }, [formData])

  function handleFieldChange(event) {
    const { name, value } = event.target
    setFormData(previous => ({ ...previous, [name]: value }))
    setMessage('')
  }

  function resetForm(text) {
    setFormData({ ...emptyForm })
    setIsSubmitted(false)
    setMessage(text)
    setFailure('')
    setTour('')
    setQuantity('1')
  }

  async function handleSubmit(event) {
    event.preventDefault()
    if (busy || blocked) return
    const problems = validateOrderForm(formData)
    const firstError = Object.keys(problems)[0]
    if (firstError) {
      setIsSubmitted(true)
      setMessage('Проверьте отмеченные поля.')
      event.currentTarget.elements.namedItem(firstError).focus()
      return
    }
    const controller = new AbortController()
    pending.current = controller
    setBusy(true)
    setFailure('')
    setMessage('')
    try {
      const result = await prepareOrder(cart, fromCart ? promo : '', controller.signal)
      if (controller.signal.aborted) return
      if (result.changed) {
        setFailure('Цена или доступность изменилась. Проверьте обновлённые условия перед повторной отправкой.')
        retry()
        return
      }
      setReceipt({ cart })
      if (fromCart) clear()
      resetForm('')
    } catch {
      if (!controller.signal.aborted) setFailure('Не удалось проверить туры. Повторите отправку.')
    } finally {
      if (!controller.signal.aborted) setBusy(false)
    }
  }

  function field(name) {
    return { name, value: formData[name], error: errors[name], onChange: handleFieldChange }
  }

  if (receipt) {
    return (
      <section className="info-page" id="order">
        <h1>Заявка подготовлена</h1>
        <Alert severity="success" role="status">Заявка подготовлена. Это учебная имитация без бронирования и оплаты.</Alert>
        {receipt.cart?.rows.map(row => <p key={row.id}>{row.product.title} · {row.quantity} чел.</p>)}
        {receipt.cart && <CartTotal cart={receipt.cart} />}
        <Button component={Link} to="/catalog" variant="contained">Вернуться в каталог</Button>
        <Button onClick={() => setReceipt(null)} component={Link} to="/order">Новая заявка</Button>
      </section>
    )
  }

  return (
    <Paper component="section" elevation={0} id="order" className="order-page" aria-labelledby="order-title">
      <div>
        <h1 id="order-title">{fromCart ? 'Оформление заказа' : 'Заявка на консультацию'}</h1>
        {isLoading || error ? <LoadStatus error={error} retry={retry} /> : (
          <Stack spacing={2} sx={{ mt: 3 }}>
            {!fromCart && <>
              <TextField select label="Тур" disabled={busy} value={tour} onChange={e => setTour(e.target.value)}>
                <MenuItem value="">Только консультация</MenuItem>
                {tour && !data.some(p => String(p.id) === tour) && <MenuItem disabled value={tour}>Тур не найден</MenuItem>}
                {data.map(p => <MenuItem key={p.id} disabled={!p.isAvailable} value={String(p.id)}>
                  {p.title}{!p.isAvailable && ' — нет мест'}
                </MenuItem>)}
              </TextField>
              {tour && <TextField type="number" disabled={busy} label="Количество человек" value={quantity}
                onChange={e => setQuantity(e.target.value)} error={!validQuantity}
                helperText={!validQuantity ? 'Введите целое число от 1 до 99' : undefined} />}
            </>}
            {cart && (!cart.canOrder ? <Alert severity="warning">Выберите доступные туры для оформления.</Alert> :
              validQuantity && <>
                {cart.rows.map(row => <div key={row.id}>{row.product.title} · {row.quantity} чел. · {money.format(row.amount)}</div>)}
                <CartTotal cart={cart} />
              </>)}
            {fromCart && <Link to="/cart">Изменить корзину</Link>}
          </Stack>
        )}
        <p>Это учебная форма. Используйте вымышленные данные. Черновик сохраняется в этом браузере.</p>
      </div>
      <Stack component="form" spacing={2.5} noValidate onSubmit={handleSubmit}>
        <FormField {...field('name')} label="Имя" required autoComplete="name" disabled={busy} />
        <FormField {...field('email')} label="Электронная почта" type="email" required autoComplete="email" disabled={busy} />
        <FormField {...field('phone')} label="Телефон" type="tel" required autoComplete="tel" disabled={busy} />
        <FormField {...field('comment')} label="Комментарий (необязательно)" as="textarea" disabled={busy}
          placeholder="Например, хочу на Бали в мае на 10 дней" />
        <div className="form-actions">
          <Button type="submit" disabled={Boolean(blocked || busy)} variant="contained">{busy ? 'Проверяем заявку…' : 'Отправить заявку'}</Button>
          <Button type="button" disabled={busy} variant="outlined" onClick={() => resetForm('Поля очищены.')}>Очистить черновик</Button>
        </div>
        {message && <Alert severity={isSubmitted ? 'error' : 'success'} role="status">{message}</Alert>}
        {failure && <Alert severity="error">{failure}</Alert>}
        <div ref={storageWarning} hidden>
          <Alert severity="warning">Не удалось обновить черновик в браузере.</Alert>
        </div>
      </Stack>
    </Paper>
  )
}
