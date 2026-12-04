import { Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'

export default function NotFoundPage() {
  return (
    <main className="container-main flex min-h-[65vh] flex-col items-center justify-center py-16 text-center">
      <p className="text-8xl font-bold tracking-tight text-[#c44713]">404</p>
      <h1 className="mt-3 text-3xl font-bold">Страница не найдена</h1>
      <p className="mt-3 max-w-md text-[#706c65]">
        Похоже, такой страницы нет. Проверьте адрес или вернитесь к покупкам.
      </p>
      <Link className="btn-primary mt-7" to="/">
        <ArrowLeft size={17} /> На главную
      </Link>
    </main>
  )
}
