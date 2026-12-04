import { useEffect, useMemo, useState } from 'react'
import { RotateCcw } from 'lucide-react'
import { getProducts } from '../api/productsApi'
import CatalogControls from '../components/CatalogControls'
import ProductList from '../components/ProductList'
import { filterAndSortProducts } from '../utils/productUtils'
import styles from './CatalogPage.module.css'

const emptyFilters = {
  query: '',
  category: 'all',
  maxPrice: 'all',
  sort: 'default',
}

export default function CatalogPage() {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [retry, setRetry] = useState(0)
  const [filters, setFilters] = useState(emptyFilters)

  useEffect(() => {
    const controller = new AbortController()
    getProducts({ signal: controller.signal })
      .then((data) => {
        setProducts(data)
        setError('')
      })
      .catch((failure) => {
        if (failure.name !== 'AbortError') setError(failure.message)
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false)
      })
    return () => controller.abort()
  }, [retry])

  const visibleProducts = useMemo(
    () => filterAndSortProducts(products, filters),
    [products, filters],
  )

  return (
    <main className="container-main py-8 md:py-12">
      <section className={`${styles.intro} mb-8 px-6 py-9 md:px-10 md:py-12`}>
        <p className="eyebrow">Каталог PcMarket</p>
        <h1 className="relative z-10 mt-2 text-4xl font-bold tracking-tight md:text-5xl">
          Найдите своё устройство
        </h1>
        <p className="relative z-10 mt-3 max-w-xl text-[#706c65]">
          Готовые компьютеры и видеокарты для любых задач. Сравнивайте,
          выбирайте и добавляйте в корзину.
        </p>
      </section>
      <div className="grid items-start gap-6 lg:grid-cols-[270px_minmax(0,1fr)]">
        <aside className="lg:sticky lg:top-27">
          <CatalogControls
            filters={filters}
            onChange={setFilters}
            onReset={() => setFilters(emptyFilters)}
            count={visibleProducts.length}
          />
        </aside>
        <section aria-label="Товары каталога">
          <div className="mb-5 flex items-center justify-between">
            <h2 className="text-2xl font-bold">Все товары</h2>
            <span className="text-sm text-[#706c65]">
              {visibleProducts.length} из {products.length}
            </span>
          </div>
          {loading ? (
            <div
              className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3"
              aria-label="Загрузка товаров"
            >
              {[1, 2, 3, 4, 5, 6].map((item) => (
                <div
                  key={item}
                  className="h-90 animate-pulse rounded-3xl bg-[#e9e3da]"
                />
              ))}
            </div>
          ) : error ? (
            <div className="empty-panel" role="alert">
              <h3 className="text-xl font-bold">Каталог не загрузился</h3>
              <p className="mt-2 text-[#706c65]">{error}</p>
              <button
                className="btn-primary mt-5"
                onClick={() => {
                  setLoading(true)
                  setRetry((value) => value + 1)
                }}
              >
                <RotateCcw size={17} /> Повторить
              </button>
            </div>
          ) : visibleProducts.length ? (
            <ProductList products={visibleProducts} />
          ) : (
            <div className="empty-panel">
              <h3 className="text-xl font-bold">Ничего не найдено</h3>
              <p className="mt-2 text-[#706c65]">
                Попробуйте изменить запрос или сбросить фильтры.
              </p>
              <button
                type="button"
                className="btn-primary mt-5"
                onClick={() => setFilters(emptyFilters)}
              >
                Сбросить фильтры
              </button>
            </div>
          )}
        </section>
      </div>
    </main>
  )
}
