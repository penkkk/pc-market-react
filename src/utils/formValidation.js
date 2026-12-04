export function validateOrder(values) {
  const errors = {}
  if (!values.productId) errors.productId = 'Выберите товар или тему заявки.'
  if (!values.name.trim()) errors.name = 'Введите имя.'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim()))
    errors.email = 'Введите корректный e-mail.'
  const digits = values.phone.replace(/\D/g, '')
  if (
    !/^[+()\d\s-]+$/.test(values.phone.trim()) ||
    !(digits.length === 10 || (digits.length === 11 && /^[78]/.test(digits)))
  ) {
    errors.phone = 'Введите телефон из 10 цифр или 11 цифр с кодом 7/8.'
  }
  if (!values.consent)
    errors.consent = 'Подтвердите согласие на обработку данных.'
  return errors
}
