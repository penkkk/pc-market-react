export const categoryNames = { pc: 'Готовые ПК', gpu: 'Видеокарты' }

export const formatPrice = (price) =>
  new Intl.NumberFormat('ru-RU').format(price) + ' ₽'

export function filterAndSortProducts(
  products,
  { query = '', category = 'all', sort = 'default', maxPrice = 'all' },
) {
  const search = query.trim().toLocaleLowerCase('ru')
  const result = products.filter(
    (product) =>
      product.title.toLocaleLowerCase('ru').includes(search) &&
      (category === 'all' || product.category === category) &&
      (maxPrice === 'all' || product.price <= Number(maxPrice)),
  )
  if (sort === 'price-asc') result.sort((a, b) => a.price - b.price)
  if (sort === 'price-desc') result.sort((a, b) => b.price - a.price)
  if (sort === 'title-asc')
    result.sort((a, b) => a.title.localeCompare(b.title, 'ru'))
  return result
}
