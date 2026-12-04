import { Link, NavLink } from 'react-router-dom'
import { Monitor, ShoppingBag } from 'lucide-react'
import { useShop } from '../context/useShop'

const navItems = [
  { to: '/', label: 'Главная', end: true },
  { to: '/catalog', label: 'Каталог' },
  { to: '/order', label: 'Заявка' },
]

export default function Header() {
  const { cartCount } = useShop()
  const cartLabel = `${cartCount} ${cartCount % 10 === 1 && cartCount % 100 !== 11 ? 'товар' : cartCount % 10 >= 2 && cartCount % 10 <= 4 && (cartCount % 100 < 12 || cartCount % 100 > 14) ? 'товара' : 'товаров'} в корзине`
  return (
    <>
      <header className="sticky top-0 z-30 border-b border-[#e7e1d7] bg-[#f7f4ed]/95 backdrop-blur-xl">
        <div className="container-main flex min-h-18 flex-wrap items-center justify-between gap-3 py-3">
          <Link
            to="/"
            className="flex items-center gap-2 text-xl font-bold tracking-tight text-[#252422]"
            aria-label="PcMarket — главная"
          >
            <span className="flex size-9 items-center justify-center rounded-xl bg-[#c44713] text-white">
              <Monitor size={20} strokeWidth={2.2} />
            </span>
            Pc<span className="text-[#c44713]">Market</span>
          </Link>
          <nav
            aria-label="Основная навигация"
            className="order-3 flex w-full items-center gap-1 overflow-x-auto sm:order-0 sm:w-auto"
          >
            {navItems.map(({ to, label, end }) => (
              <NavLink
                key={to}
                to={to}
                end={end}
                className={({ isActive }) =>
                  `nav-link ${isActive ? 'nav-link-active' : ''}`
                }
              >
                {label}
              </NavLink>
            ))}
          </nav>
          <NavLink
            to="/cart"
            className={({ isActive }) =>
              `relative flex items-center gap-2 rounded-xl border px-3 py-2 font-semibold transition-colors ${isActive ? 'border-[#c44713] text-[#c44713]' : 'border-[#ded6ca] hover:border-[#c44713]'}`
            }
          >
            <ShoppingBag size={19} />
            <span className="hidden sm:inline">Корзина</span>
            <span
              className="flex min-w-5 items-center justify-center rounded-full bg-[#c44713] px-1 text-xs text-white"
              aria-label={cartLabel}
            >
              {cartCount}
            </span>
          </NavLink>
        </div>
      </header>
    </>
  )
}
