import { Link } from 'react-router-dom'
import { ArrowUpRight, Cpu, Plus } from 'lucide-react'
import { useShop } from '../context/useShop'
import { categoryNames, formatPrice } from '../utils/productUtils'
import styles from './ProductCard.module.css'

export function ProductMedia({ product, className = '' }) {
  return (
    <div className={`${styles.media} ${className}`}>
      {product.image ? (
        <img src={product.image} alt={product.title} loading="lazy" />
      ) : (
        <div className={styles.placeholder}>
          <Cpu size={78} strokeWidth={1.2} aria-hidden="true" />
        </div>
      )}
      {product.badge && <span className={styles.badge}>{product.badge}</span>}
    </div>
  )
}

export default function ProductCard({ product }) {
  const { addToCart } = useShop()
  return (
    <article className={styles.card}>
      <Link
        to={`/catalog/${product.id}`}
        aria-label={`Подробнее: ${product.title}`}
      >
        <ProductMedia product={product} />
      </Link>
      <div className="flex grow flex-col p-5">
        <div className="mb-3 flex items-center justify-between gap-2 text-xs font-semibold uppercase tracking-wide text-[#8b8175]">
          <span>{categoryNames[product.category]}</span>
          <span
            className={
              product.isAvailable ? 'text-emerald-700' : 'text-[#9b6b5b]'
            }
          >
            {product.isAvailable ? 'В наличии' : 'Нет в наличии'}
          </span>
        </div>
        <Link
          to={`/catalog/${product.id}`}
          className="mb-2 text-lg font-bold leading-snug text-[#252422] hover:text-[#c44713]"
        >
          {product.title}
        </Link>
        <p className="mb-5 line-clamp-2 text-sm leading-relaxed text-[#706c65]">
          {product.description}
        </p>
        <div className="mt-auto flex items-center justify-between gap-3 border-t border-[#eee8df] pt-4">
          <strong className="text-lg text-[#252422]">
            {formatPrice(product.price)}
          </strong>
          <div className="flex gap-2">
            <Link
              className="icon-button"
              to={`/catalog/${product.id}`}
              aria-label={`Подробнее о ${product.title}`}
            >
              <ArrowUpRight size={18} />
            </Link>
            <button
              className="icon-button icon-button-primary"
              type="button"
              onClick={() => addToCart(product)}
              disabled={!product.isAvailable}
              aria-label={`Добавить в корзину: ${product.title}`}
            >
              <Plus size={19} />
            </button>
          </div>
        </div>
      </div>
    </article>
  )
}
