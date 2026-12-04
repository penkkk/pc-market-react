import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowRight,
} from 'lucide-react'
import { getProducts } from '../api/productsApi'
import ProductList from '../components/ProductList'
import styles from './HomePage.module.css'

export default function HomePage() {
  const [featured, setFeatured] = useState([])
  useEffect(() => {
    const controller = new AbortController()
    getProducts({ signal: controller.signal })
      .then((products) =>
        setFeatured(
          products.filter((product) => product.isAvailable).slice(0, 3),
        ),
      )
      .catch(() => {})
    return () => controller.abort()
  }, [])

  return (
    <main className="container-main py-8 md:py-12">
      <section
        className={`${styles.hero} grid items-center gap-8 px-6 py-10 md:grid-cols-2 md:px-12 md:py-16`}
      >
        <div className="relative z-10">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-2 text-sm text-orange-200">
            Ваш новый уровень производительности
          </div>
          <h1 className="max-w-[620px] text-4xl font-bold leading-[1.07] tracking-tight sm:text-5xl lg:text-6xl">
            Техника, которая{' '}
            <span className="text-[#ff8750]">успевает за вами.</span>
          </h1>
          <p className="mt-6 max-w-lg text-base leading-relaxed text-[#e2ddd5] sm:text-lg">
            Готовые ПК и видеокарты для игр, работы и творчества. Выберите
            конфигурацию под свои задачи.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link className="btn-primary" to="/catalog">
              Смотреть каталог <ArrowRight size={18} />
            </Link>
            <Link className="btn-outline-light" to="/order">
              Нужна консультация
            </Link>
          </div>
        </div>
        <div className="relative flex justify-center">
          <img
            className={styles.heroImage}
            src="/img/gaming-pc.webp"
            alt="Игровой компьютер PcMarket Ultra"
          />
        </div>
      </section>

      <section
        className="my-10 grid gap-4 md:grid-cols-3"
        aria-label="Преимущества"
      >
        {[
          {

            title: 'Проверенная сборка',
            text: 'Подбираем совместимые комплектующие и проверяем каждый ПК.',
          },
          {

            title: 'Гарантия до 3 лет',
            text: 'Официальная гарантия на компьютеры и комплектующие.',
          },
          {

            title: 'Помощь с выбором',
            text: 'Поможем подобрать технику под ваши цели и бюджет.',
          },
        ].map(({ title, text }) => (
          <article className={styles.feature} key={title}>
            <h2 className="text-lg font-bold">{title}</h2>
            <p className="mt-2 text-sm leading-relaxed text-[#706c65]">
              {text}
            </p>
          </article>
        ))}
      </section>

      <section className="py-8">
        <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="eyebrow">Выбор PcMarket</p>
            <h2 className="section-title">Популярные товары</h2>
          </div>
          <Link
            to="/catalog"
            className="flex items-center gap-2 font-semibold text-[#c44713] hover:underline"
          >
            Весь каталог <ArrowRight size={18} />
          </Link>
        </div>
        {featured.length > 0 ? (
          <ProductList products={featured} />
        ) : (
          <p className="text-[#706c65]">Загружаем подборку товаров…</p>
        )}
      </section>

      <section className="my-12 flex flex-col items-start justify-between gap-5 rounded-3xl bg-[#e8d7c6] p-8 md:flex-row md:items-center md:p-10">
        <div>
          <p className="eyebrow">Не уверены в выборе?</p>
          <h2 className="mt-2 text-2xl font-bold md:text-3xl">
            Расскажите о задаче — поможем определиться.
          </h2>
        </div>
        <Link to="/order" className="btn-dark shrink-0">
          Оставить заявку <ArrowRight size={18} />
        </Link>
      </section>
    </main>
  )
}
