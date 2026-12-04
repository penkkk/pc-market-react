import { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import {
  CheckCircle2,
  Mail,
  MessageSquareText,
  ShieldCheck,
} from 'lucide-react'
import { getProducts } from '../api/productsApi'
import FormField from '../components/FormField'
import { validateOrder } from '../utils/formValidation'
import styles from './OrderPage.module.css'

const DRAFT_KEY = 'pcmarket-order-draft-v1'
const initialValues = {
  productId: '',
  name: '',
  email: '',
  phone: '',
  comment: '',
  consent: false,
}

function readDraft() {
  try {
    return {
      ...initialValues,
      ...JSON.parse(localStorage.getItem(DRAFT_KEY) || '{}'),
    }
  } catch {
    return initialValues
  }
}

export default function OrderPage() {
  const [searchParams] = useSearchParams()
  const selectedProductId = searchParams.get('productId')
  const [products, setProducts] = useState([])
  const [values, setValues] = useState(() => ({
    ...readDraft(),
    ...(selectedProductId ? { productId: selectedProductId } : {}),
  }))
  const [errors, setErrors] = useState({})
  const [success, setSuccess] = useState(false)
  const [productsError, setProductsError] = useState('')

  useEffect(() => {
    const controller = new AbortController()
    getProducts({ signal: controller.signal })
      .then(setProducts)
      .catch((failure) => {
        if (failure.name !== 'AbortError') setProductsError(failure.message)
      })
    return () => controller.abort()
  }, [])

  useEffect(() => {
    try {
      if (
        values.productId ||
        values.name ||
        values.email ||
        values.phone ||
        values.comment
      )
        localStorage.setItem(DRAFT_KEY, JSON.stringify(values))
      else localStorage.removeItem(DRAFT_KEY)
    } catch {
      /* Storage may be disabled. */
    }
  }, [values])

  function update(field, value) {
    setValues((current) => ({ ...current, [field]: value }))
    setErrors((current) => ({ ...current, [field]: '' }))
    setSuccess(false)
  }

  function submit(event) {
    event.preventDefault()
    const nextErrors = validateOrder(values)
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length) {
      document.getElementById(Object.keys(nextErrors)[0])?.focus()
      return
    }
    setSuccess(true)
    setValues(initialValues)
  }

  return (
    <main className="container-main py-8 md:py-12">
      <div className="mb-8">
        <p className="eyebrow">Свяжитесь с нами</p>
        <h1 className="section-title mt-2">Оставить заявку</h1>
        <p className="mt-3 max-w-2xl text-[#706c65]">
          Укажите товар и контакты. Мы подготовим заявку и поможем с выбором.
        </p>
      </div>
      <div className="grid items-start gap-7 lg:grid-cols-[minmax(0,1fr)_340px]">
        <form
          className="space-y-5 rounded-3xl border border-[#e7e1d7] bg-white p-6 shadow-sm md:p-9"
          onSubmit={submit}
          noValidate
        >
          <div>
            <h2 className="text-xl font-bold">Детали заявки</h2>
            <p className="mt-1 text-sm text-[#706c65]">
              Поля со звёздочкой обязательны.
            </p>
          </div>
          <FormField
            id="productId"
            label="Товар или тема заявки *"
            error={errors.productId}
          >
            <select
              id="productId"
              className="field-input"
              value={values.productId}
              onChange={(event) => update('productId', event.target.value)}
              aria-invalid={Boolean(errors.productId)}
              aria-describedby={
                errors.productId ? 'productId-error' : undefined
              }
            >
              <option value="">Выберите из списка</option>
              <option value="consultation">Консультация по подбору ПК</option>
              {products.map((product) => (
                <option value={product.id} key={product.id}>
                  {product.title}
                </option>
              ))}
            </select>
            {productsError && (
              <p className="mt-1 text-sm text-red-700">
                Каталог не загрузился. Можно выбрать консультацию.
              </p>
            )}
          </FormField>
          <div className="grid gap-5 sm:grid-cols-2">
            <FormField id="name" label="Ваше имя *" error={errors.name}>
              <input
                id="name"
                className="field-input"
                value={values.name}
                onChange={(event) => update('name', event.target.value)}
                placeholder="Иван Иванов"
                autoComplete="name"
                aria-invalid={Boolean(errors.name)}
                aria-describedby={errors.name ? 'name-error' : undefined}
              />
            </FormField>
            <FormField id="phone" label="Телефон *" error={errors.phone}>
              <input
                id="phone"
                className="field-input"
                type="tel"
                value={values.phone}
                onChange={(event) => update('phone', event.target.value)}
                placeholder="+7 (999) 000-00-00"
                autoComplete="tel"
                aria-invalid={Boolean(errors.phone)}
                aria-describedby={errors.phone ? 'phone-error' : undefined}
              />
            </FormField>
          </div>
          <FormField id="email" label="E-mail *" error={errors.email}>
            <input
              id="email"
              className="field-input"
              type="email"
              value={values.email}
              onChange={(event) => update('email', event.target.value)}
              placeholder="example@mail.ru"
              autoComplete="email"
              aria-invalid={Boolean(errors.email)}
              aria-describedby={errors.email ? 'email-error' : undefined}
            />
          </FormField>
          <FormField id="comment" label="Комментарий">
            <textarea
              id="comment"
              className="field-input min-h-30 resize-y"
              value={values.comment}
              onChange={(event) => update('comment', event.target.value)}
              placeholder="Расскажите о пожеланиях к заказу"
              rows="4"
            />
          </FormField>
          <div>
            <label className="flex cursor-pointer items-start gap-3 text-sm leading-relaxed">
              <input
                id="consent"
                type="checkbox"
                className="mt-1 size-4 accent-[#c44713]"
                checked={values.consent}
                onChange={(event) => update('consent', event.target.checked)}
                aria-invalid={Boolean(errors.consent)}
                aria-describedby={errors.consent ? 'consent-error' : undefined}
              />
              <span>Я согласен на обработку персональных данных *</span>
            </label>
            {errors.consent && (
              <p
                className="mt-1 text-sm text-red-700"
                id="consent-error"
                role="alert"
              >
                {errors.consent}
              </p>
            )}
          </div>
          <button className="btn-primary" type="submit">
            Подготовить заявку <MessageSquareText size={18} />
          </button>
          {success && (
            <div
              role="status"
              className="flex items-start gap-3 rounded-xl bg-emerald-50 p-4 text-emerald-800"
            >
              <CheckCircle2 className="shrink-0" size={21} />
              <p>
                Заявка подготовлена. Данные введены корректно. Это
                демонстрационная форма, отправка на сервер пока не подключена.
              </p>
            </div>
          )}
        </form>
        <aside className={`${styles.aside} p-7 md:p-8`}>
          <div className="relative z-10">
            <p className="text-sm font-semibold uppercase tracking-widest text-[#ff8750]">
              Мы рядом
            </p>
            <h2 className="mt-4 text-3xl font-bold leading-tight">
              Поможем подобрать решение для вашей задачи.
            </h2>
            <p className="mt-5 leading-relaxed text-[#e2ddd5]">
              Рабочая станция, игровой ПК или обновление видеокарты — начните с
              заявки, и мы обсудим детали.
            </p>
            <div className="mt-10 space-y-4 border-t border-white/20 pt-6 text-sm">
              <p className="flex items-center gap-3">
                <ShieldCheck size={19} className="text-[#ff8750]" /> Гарантия на
                товары до 3 лет
              </p>
              <p className="flex items-center gap-3">
                <Mail size={19} className="text-[#ff8750]" /> Ответим на ваши
                вопросы
              </p>
            </div>
          </div>
        </aside>
      </div>
    </main>
  )
}
