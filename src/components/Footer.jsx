import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="mt-auto border-t border-[#e7e1d7] bg-white/70">
      <div className="container-main flex flex-col gap-5 py-8 text-sm text-[#706c65] sm:flex-row sm:items-center sm:justify-between">
        <div>
          <strong className="text-[#252422]">PcMarket</strong>
          <p>Компьютеры и комплектующие для ваших задач.</p>
        </div>
        <div className="flex gap-5">
          <Link className="hover:text-[#c44713]" to="/catalog">
            Каталог
          </Link>
          <Link className="hover:text-[#c44713]" to="/order">
            Заявка
          </Link>
          <Link className="hover:text-[#c44713]" to="/cart">
            Корзина
          </Link>
        </div>
        <span>© {new Date().getFullYear()} PcMarket</span>
      </div>
    </footer>
  )
}
