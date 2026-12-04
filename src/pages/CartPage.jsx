import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowRight,
  Minus,
  Plus,
  RotateCcw,
  ShoppingBag,
  Trash2,
} from 'lucide-react'
import { getProducts } from '../api/productsApi'
import { useShop } from '../context/useShop'
import { formatPrice } from '../utils/productUtils'

export default function CartPage() {
  const { cart, updateQuantity, removeFromCart, clearCart } = useShop()
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [retry, setRetry] = useState(0)
  const [promo, setPromo] = useState('')
  const [promoApplied, setPromoApplied] = useState(false)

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

  const items = cart
    .map((entry) => ({
      ...entry,
      product: products.find((product) => product.id === entry.id),
    }))
    .filter((entry) => entry.product)
  const subtotal = items.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0,
  )
  const discount = promoApplied ? Math.round(subtotal * 0.05) : 0

  return (
    <main className="container-main py-8 md:py-12">
      <div className="mb-8">
        <p className="eyebrow">Ваш выбор</p>
        <h1 className="section-title mt-2">Корзина</h1>
        <p className="mt-2 text-[#706c65]">
          Товары сохраняются в этом браузере.
        </p>
      </div>
      {loading ? (
        <div
          className="h-72 animate-pulse rounded-3xl bg-[#e9e3da]"
          aria-label="Загрузка корзины"
        />
      ) : error ? (
        <div className="empty-panel" role="alert">
          <h2 className="text-xl font-bold">Не удалось загрузить корзину</h2>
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
      ) : items.length === 0 ? (
        <div className="empty-panel">
          <ShoppingBag size={40} className="mx-auto mb-4 text-[#c44713]" />
          <h2 className="text-2xl font-bold">Корзина пока пустая</h2>
          <p className="mt-2 text-[#706c65]">
            Выберите товары в каталоге, чтобы они появились здесь.
          </p>
          <Link className="btn-primary mt-6" to="/catalog">
            Перейти в каталог <ArrowRight size={17} />
          </Link>
        </div>
      ) : (
        <div className="grid items-start gap-7 lg:grid-cols-[minmax(0,1fr)_340px]">
          <div className="space-y-4">
            {items.map(({ product, quantity }) => (
              <article
                key={product.id}
                className="flex flex-col gap-5 rounded-2xl border border-[#e7e1d7] bg-white p-5 sm:flex-row sm:items-center"
              >
                <div className="grid size-28 shrink-0 place-items-center overflow-hidden rounded-xl bg-[#eee8df]">
                  {product.image ? (
                    <img
                      className="h-full w-full object-contain"
                      src={product.image}
                      alt=""
                    />
                  ) : (
                    <ShoppingBag className="text-[#b5a99a]" size={32} />
                  )}
                </div>
                <div className="min-w-0 grow">
                  <Link
                    className="text-lg font-bold hover:text-[#c44713]"
                    to={`/catalog/${product.id}`}
                  >
                    {product.title}
                  </Link>
                  <p className="mt-1 text-sm text-[#706c65]">
                    {formatPrice(product.price)} за шт.
                  </p>
                  <strong className="mt-2 block text-lg">
                    {formatPrice(product.price * quantity)}
                  </strong>
                </div>
                <div className="flex items-center justify-between gap-3 sm:flex-col sm:items-end">
                  <div className="flex items-center rounded-xl border border-[#ded6ca]">
                    <button
                      className="p-2.5 hover:text-[#c44713]"
                      aria-label={`Уменьшить количество ${product.title}`}
                      onClick={() => updateQuantity(product.id, quantity - 1)}
                    >
                      <Minus size={16} />
                    </button>
                    <span className="min-w-7 text-center font-semibold">
                      {quantity}
                    </span>
                    <button
                      className="p-2.5 hover:text-[#c44713]"
                      aria-label={`Увеличить количество ${product.title}`}
                      onClick={() => updateQuantity(product.id, quantity + 1)}
                    >
                      <Plus size={16} />
                    </button>
                  </div>
                  <button
                    className="flex items-center gap-1 text-sm text-[#8b8175] hover:text-red-700"
                    onClick={() => removeFromCart(product.id)}
                  >
                    <Trash2 size={16} /> Удалить
                  </button>
                </div>
              </article>
            ))}
            <button
              className="text-sm font-semibold text-[#8b8175] hover:text-red-700"
              onClick={clearCart}
            >
              Очистить корзину
            </button>
          </div>
          <aside className="rounded-2xl border border-[#e7e1d7] bg-white p-6 shadow-sm">
            <h2 className="text-xl font-bold">Итого</h2>
            <div className="mt-5 space-y-3 text-sm">
              <div className="flex justify-between">
                <span className="text-[#706c65]">Товары</span>
                <strong>{formatPrice(subtotal)}</strong>
              </div>
              {promoApplied && (
                <div className="flex justify-between text-emerald-700">
                  <span>Скидка 5%</span>
                  <strong>−{formatPrice(discount)}</strong>
                </div>
              )}
            </div>
            <div className="mt-5 border-t border-[#eee8df] pt-5">
              <label htmlFor="promo" className="field-label">
                Промокод
              </label>
              <div className="flex gap-2">
                <input
                  id="promo"
                  className="field-input min-w-0"
                  value={promo}
                  onChange={(event) => {
                    setPromo(event.target.value)
                    setPromoApplied(false)
                  }}
                  placeholder="PCMARKET5"
                />
                <button
                  type="button"
                  className="btn-secondary px-3"
                  onClick={() =>
                    setPromoApplied(promo.trim().toUpperCase() === 'PCMARKET5')
                  }
                >
                  Применить
                </button>
              </div>
              {promo && !promoApplied && (
                <p className="mt-1 text-xs text-[#706c65]">
                  Код PCMARKET5 даёт скидку 5%.
                </p>
              )}
            </div>
            <div className="mt-6 flex items-end justify-between border-t border-[#eee8df] pt-5">
              <span className="text-[#706c65]">К оплате</span>
              <strong className="text-2xl">
                {formatPrice(subtotal - discount)}
              </strong>
            </div>
            <Link
              className="btn-primary mt-6 w-full"
              to={`/order?productId=${items[0].product.id}`}
            >
              Перейти к заявке <ArrowRight size={17} />
            </Link>
            <p className="mt-3 text-xs leading-relaxed text-[#8b8175]">
              Заявка демонстрационная: реальная оплата и отправка заказа пока не
              подключены.
            </p>
          </aside>
        </div>
      )}
    </main>
  )
}
