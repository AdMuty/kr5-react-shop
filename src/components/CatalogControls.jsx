import { regions } from '../data/products'

export default function CatalogControls({
  searchQuery, selectedCategory, sortType,
  onSearchChange, onCategoryChange, onSortChange,
}) {
  function resetControls() {
    onSearchChange('')
    onCategoryChange('all')
    onSortChange('default')
  }

  return (
    <div className="catalog-controls">
      <label>
        Поиск по названию
        <input
          type="search"
          placeholder="Например, Бали"
          value={searchQuery}
          onChange={event => onSearchChange(event.target.value)}
        />
      </label>
      <label>
        Регион
        <select value={selectedCategory} onChange={event => onCategoryChange(event.target.value)}>
          <option value="all">Все регионы</option>
          {Object.entries(regions).map(([key, label]) => (
            <option key={key} value={key}>{label}</option>
          ))}
        </select>
      </label>
      <label>
        Сортировка
        <select value={sortType} onChange={event => onSortChange(event.target.value)}>
          <option value="default">По умолчанию</option>
          <option value="price-asc">Сначала дешевле</option>
          <option value="price-desc">Сначала дороже</option>
          <option value="title-asc">По названию А–Я</option>
        </select>
      </label>
      <button type="button" onClick={resetControls}>Сбросить</button>
    </div>
  )
}
