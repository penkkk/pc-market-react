import { Search, SlidersHorizontal, X } from 'lucide-react'

export default function CatalogControls({ filters, onChange, onReset, count }) {
  const update = (key, value) => onChange({ ...filters, [key]: value })
  return (
    <div className="space-y-5 rounded-2xl border border-[#e8e1d7] bg-white p-5 shadow-sm">
      <div className="flex items-center gap-2">
        <SlidersHorizontal size={19} className="text-[#c44713]" />
        <h2 className="text-lg font-bold">Найти своё</h2>
      </div>
      <label className="block">
        <span className="field-label">Поиск по названию</span>
        <span className="relative block">
          <Search
            size={18}
            className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[#92877b]"
          />
          <input
            className="field-input field-input-search"
            type="search"
            value={filters.query}
            onChange={(event) => update('query', event.target.value)}
            placeholder="Название товара"
          />
        </span>
      </label>
      <label className="block">
        <span className="field-label">Категория</span>
        <select
          className="field-input"
          value={filters.category}
          onChange={(event) => update('category', event.target.value)}
        >
          <option value="all">Все категории</option>
          <option value="pc">Готовые ПК</option>
          <option value="gpu">Видеокарты</option>
        </select>
      </label>
      <label className="block">
        <span className="field-label">Цена до</span>
        <select
          className="field-input"
          value={filters.maxPrice}
          onChange={(event) => update('maxPrice', event.target.value)}
        >
          <option value="all">Без ограничения</option>
          <option value="50000">50 000 ₽</option>
          <option value="100000">100 000 ₽</option>
          <option value="150000">150 000 ₽</option>
        </select>
      </label>
      <label className="block">
        <span className="field-label">Сортировка</span>
        <select
          className="field-input"
          value={filters.sort}
          onChange={(event) => update('sort', event.target.value)}
        >
          <option value="default">По умолчанию</option>
          <option value="price-asc">Сначала дешевле</option>
          <option value="price-desc">Сначала дороже</option>
          <option value="title-asc">По названию</option>
        </select>
      </label>
      <div className="flex items-center justify-between border-t border-[#eee8df] pt-4 text-sm">
        <span className="text-[#706c65]">
          Найдено: <strong className="text-[#252422]">{count}</strong>
        </span>
        <button
          type="button"
          onClick={onReset}
          className="flex items-center gap-1 font-semibold text-[#c44713] hover:underline"
        >
          <X size={15} /> Сбросить
        </button>
      </div>
    </div>
  )
}
