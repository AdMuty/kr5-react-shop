import { Button, FormControl, InputLabel, Select, MenuItem, TextField } from '@mui/material'
import { regions } from '../data/regions'

export default function CatalogControls({
  searchQuery, selectedCategory, sortType, range, onRangeChange,
  onSearchChange, onCategoryChange, onSortChange,
}) {
  function resetControls() {
    onSearchChange('')
    onCategoryChange('all')
    onSortChange('default')
    onRangeChange({ min: '', max: '' })
  }

  return (
    <div className="catalog-controls">
      <TextField id="search" type="search" label="Поиск по названию" placeholder="Например, Бали"
        value={searchQuery} onChange={event => onSearchChange(event.target.value)} />
      <FormControl>
        <InputLabel id="region-label">Регион</InputLabel>
        <Select labelId="region-label" label="Регион" value={selectedCategory}
          onChange={event => onCategoryChange(event.target.value)}>
          <MenuItem value="all">Все регионы</MenuItem>
          {Object.entries(regions).map(([key, label]) => (
            <MenuItem key={key} value={key}>{label}</MenuItem>
          ))}
        </Select>
      </FormControl>
      <FormControl>
        <InputLabel id="sort-label">Сортировка</InputLabel>
        <Select labelId="sort-label" label="Сортировка" value={sortType}
          onChange={event => onSortChange(event.target.value)}>
          <MenuItem value="default">По умолчанию</MenuItem>
          <MenuItem value="price-asc">Сначала дешевле</MenuItem>
          <MenuItem value="price-desc">Сначала дороже</MenuItem>
          <MenuItem value="title-asc">По названию А–Я</MenuItem>
        </Select>
      </FormControl>
      <fieldset>
        <legend>Цена за человека, ₽</legend>
        <div className="price-range">
          {['min', 'max'].map(key => (
            <TextField key={key} label={key === 'min' ? 'От' : 'До'} value={range[key]}
              slotProps={{ htmlInput: { inputMode: 'numeric', maxLength: 9 } }}
              onChange={event => onRangeChange({ ...range, [key]: event.target.value.replace(/\D/g, '') })} />
          ))}
        </div>
        {range.max !== '' && Number(range.min) > Number(range.max) &&
          <small role="alert">Минимальная цена выше максимальной.</small>}
      </fieldset>
      <Button variant="outlined" onClick={resetControls}>Сбросить</Button>
    </div>
  )
}
