export function validateOrderForm({ name, email, phone, comment }) {
  const errors = {}
  if ((name.match(/\p{L}/gu) ?? []).length < 2 || !/^[\p{L}\p{M} ’'-]+$/u.test(name.trim())) {
    errors.name = 'Введите имя без цифр, минимум две буквы.'
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
    errors.email = 'Проверьте адрес почты. Пример — name@example.com.'
  }
  if (!/^\+?[\d()\s-]+$/.test(phone.trim()) || !/^\d{6,15}$/.test(phone.replace(/\D/g, ''))) {
    errors.phone = 'Введите от 6 до 15 цифр. Допустимы пробелы, скобки, дефис и плюс в начале.'
  }
  if (comment.trim() && comment.trim().length < 10) {
    errors.comment = 'Напишите минимум 10 символов или оставьте поле пустым.'
  }
  return errors
}
