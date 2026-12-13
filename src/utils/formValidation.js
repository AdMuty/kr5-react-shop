export function validateOrderForm({ name, email, phone, comment }) {
  const errors = {}
  if (name.trim().length < 2) {
    errors.name = 'Введите имя длиной не менее двух символов.'
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
    errors.email = 'Проверьте адрес почты. Пример — name@example.com.'
  }
  if (!/^\+?[\d()\s-]+$/.test(phone.trim()) || phone.replace(/\D/g, '').length < 6) {
    errors.phone = 'Введите минимум 6 цифр. Допустимы пробелы, скобки, дефис и плюс в начале.'
  }
  if (comment.trim() && comment.trim().length < 10) {
    errors.comment = 'Напишите минимум 10 символов или оставьте поле пустым.'
  }
  return errors
}
