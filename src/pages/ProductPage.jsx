import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Package,
  RotateCcw,
  ShieldCheck,
  ShoppingBag,
} from 'lucide-react'
import { getProductById } from '../api/productsApi'
import { ProductMedia } from '../components/ProductCard'
import { useShop } from '../context/useShop'
import { categoryNames, formatPrice } from '../utils/productUtils'
import styles from './ProductPage.module.css'

export default function ProductPage() {
  const { productId } = useParams()
  const [product, setProduct] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [retry, setRetry] = useState(0)
  const { addToCart } = useShop()

  useEffect(() => {
    const controller = new AbortController()
    getProductById(productId, { signal: controller.signal })
      .then((data) => {
        setProduct(data)
        setError('')
      })
      .catch((failure) => {
        if (failure.name !== 'AbortError') setError(failure.message)
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false)
      })
    return () => controller.abort()
  }, [productId, retry])

  return (
    <main className="container-main py-8 md:py-12">
      <Link
        to="/catalog"
        className="mb-7 inline-flex items-center gap-2 text-sm font-semibold text-[#706c65] hover:text-[#c44713]"
      >
        <ArrowLeft size={17} /> Назад в каталог
      </Link>
      {loading ? (
        <div
          className="h-120 animate-pulse rounded-3xl bg-[#e9e3da]"
          aria-label="Загрузка товара"
        />
      ) : error ? (
        <div className="empty-panel" role="alert">
          <h1 className="text-2xl font-bold">Не удалось загрузить товар</h1>
          <p className="mt-2">{error}</p>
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
      ) : !product ? (
        <div className="empty-panel">
          <h1 className="text-2xl font-bold">Товар не найден</h1>
          <p className="mt-2 text-[#706c65]">
            Возможно, он был удалён или адрес введён неверно.
          </p>
          <Link className="btn-primary mt-5" to="/catalog">
            Вернуться в каталог <ArrowRight size={17} />
          </Link>
        </div>
      ) : (
        <>
          <div className="grid gap-8 lg:grid-cols-2 lg:gap-12">
            <ProductMedia product={product} className={styles.media} />
            <div className="flex flex-col justify-center">
              <p className="eyebrow">{categoryNames[product.category]}</p>
              <h1 className="mt-3 text-3xl font-bold leading-tight tracking-tight md:text-5xl">
                {product.title}
              </h1>
              <p className="mt-6 text-lg leading-relaxed text-[#706c65]">
                {product.description}
              </p>
              <div className="mt-6 flex items-center gap-3">
                <span
                  className={`inline-flex items-center gap-2 rounded-full px-3 py-1 text-sm font-semibold ${product.isAvailable ? 'bg-emerald-50 text-emerald-800' : 'bg-stone-200 text-stone-600'}`}
                >
                  <span
                    className={`size-2 rounded-full ${product.isAvailable ? 'bg-emerald-600' : 'bg-stone-500'}`}
                  />
                  {product.isAvailable ? 'В наличии' : 'Нет в наличии'}
                </span>
                <span className="text-sm text-[#706c65]">
                  Гарантия {product.warrantyYears} года
                </span>
              </div>
              <div className="mt-8 border-t border-[#e7e1d7] pt-7">
                <strong className="text-4xl font-bold">
                  {formatPrice(product.price)}
                </strong>
                <div className="mt-6 flex flex-wrap gap-3">
                  <button
                    className="btn-primary"
                    type="button"
                    disabled={!product.isAvailable}
                    onClick={() => addToCart(product)}
                  >
                    <ShoppingBag size={18} /> Добавить в корзину
                  </button>
                  <Link
                    className="btn-secondary"
                    to={`/order?productId=${product.id}`}
                  >
                    Оставить заявку <ArrowRight size={18} />
                  </Link>
                </div>
              </div>
            </div>
          </div>
          <section className="mt-12 grid gap-7 rounded-3xl border border-[#e7e1d7] bg-white p-7 md:grid-cols-2 md:p-9">
            <div>
              <h2 className="text-2xl font-bold">О товаре</h2>
              <p className="mt-3 leading-relaxed text-[#706c65]">
                {product.description}
              </p>
              <p className="mt-5 flex items-center gap-2 text-sm text-[#706c65]">
                <ShieldCheck size={18} className="text-[#c44713]" /> Официальная
                гарантия {product.warrantyYears} года
              </p>
            </div>
            <div>
              <h2 className="text-2xl font-bold">Характеристики</h2>
              <ul className="mt-4 space-y-3">
                {product.specs.map((spec) => (
                  <li
                    className="flex items-start gap-3 text-[#706c65]"
                    key={spec}
                  >
                    <Check size={18} className="mt-1 shrink-0 text-[#c44713]" />
                    {spec}
                  </li>
                ))}
              </ul>
              <p className="mt-5 flex items-center gap-2 text-sm text-[#706c65]">
                <Package size={18} className="text-[#c44713]" /> Категория:{' '}
                {categoryNames[product.category]}
              </p>
            </div>
          </section>
        </>
      )}
    </main>
  )
}
