import { Alert, Button, Paper, Stack } from '@mui/material'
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
  const [formData, setFormData] = useState(readDraft)
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [message, setMessage] = useState('')
  const storageWarning = useRef(null)
  const errors = isSubmitted ? validateOrderForm(formData) : {}

  useEffect(() => {
    const hasContent = Object.values(formData).some(Boolean)
    storageWarning.current.hidden = saveStored(draftKey, hasContent ? formData : null)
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
  }

  function handleSubmit(event) {
    event.preventDefault()
    const problems = validateOrderForm(formData)
    const firstError = Object.keys(problems)[0]
    if (firstError) {
      setIsSubmitted(true)
      setMessage('Проверьте отмеченные поля.')
      event.currentTarget.elements.namedItem(firstError).focus()
      return
    }
    if (import.meta.env.DEV) console.table(formData)
    resetForm('Заявка подготовлена. Данные не отправлялись на сервер.')
  }

  function field(name) {
    return { name, value: formData[name], error: errors[name], onChange: handleFieldChange }
  }

  return (
    <Paper component="section" elevation={0} id="order" className="order-page" aria-labelledby="order-title">
      <div>
        <h1 id="order-title">Заявка на консультацию</h1>
        <p>Укажите направление и удобные даты поездки в комментарии.</p>
        <p>Это учебная форма. Используйте вымышленные данные. Черновик сохраняется в этом браузере.</p>
      </div>
      <Stack component="form" spacing={2.5} noValidate onSubmit={handleSubmit}>
        <FormField {...field('name')} label="Имя" required autoComplete="name" />
        <FormField {...field('email')} label="Электронная почта" type="email" required autoComplete="email" />
        <FormField {...field('phone')} label="Телефон" type="tel" required autoComplete="tel" />
        <FormField {...field('comment')} label="Комментарий (необязательно)" as="textarea"
          placeholder="Например, хочу на Бали в мае на 10 дней" />
        <div className="form-actions">
          <Button type="submit" variant="contained">Отправить заявку</Button>
          <Button type="button" variant="outlined" onClick={() => resetForm('Поля очищены.')}>Очистить черновик</Button>
        </div>
        {message && <Alert severity={isSubmitted ? 'error' : 'success'} role="status">{message}</Alert>}
        <div ref={storageWarning} hidden>
          <Alert severity="warning">Не удалось обновить черновик в браузере.</Alert>
        </div>
      </Stack>
    </Paper>
  )
}
