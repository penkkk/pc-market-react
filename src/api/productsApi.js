const PRODUCTS_URL = `${import.meta.env.BASE_URL}products.json`

export async function getProducts({ signal } = {}) {
  const response = await fetch(PRODUCTS_URL, { signal })
  if (!response.ok)
    throw new Error(`Не удалось загрузить каталог (${response.status}).`)
  const products = await response.json()
  if (!Array.isArray(products))
    throw new Error('Получены некорректные данные каталога.')
  return products
}

export async function getProductById(productId, options = {}) {
  const products = await getProducts(options)
  return (
    products.find((product) => String(product.id) === String(productId)) ?? null
  )
}
