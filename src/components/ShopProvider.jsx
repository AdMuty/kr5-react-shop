import { useState, useEffect, useRef } from 'react'
import { Snackbar } from '@mui/material'
import { ShopContext } from '../hooks/useShop'
import { readStored, saveStored } from '../utils/storage'
import { restoreShop, updateQuantity, maxGuests } from '../utils/cart'

const key = 'kr5-react-shop-state'

export default function ShopProvider({ children }) {
  const [shop, setShop] = useState(() => restoreShop(readStored(key)))
  const [notice, setNotice] = useState('')
  const warning = useRef(null)

  useEffect(() => {
    warning.current.hidden = saveStored(key, shop)
  }, [shop])

  function change(id, delta) {
    setShop(previous => updateQuantity(previous, id, delta))
  }

  function add(product) {
    if (!product.isAvailable) return
    if (shop.items.some(row => row.id === product.id && row.quantity >= maxGuests)) {
      setNotice('Достигнут предел количества путешественников.')
      return
    }
    change(product.id, 1)
    setNotice(`${product.title} добавлен в корзину`)
  }

  function toggleFavorite(id) {
    setShop(previous => {
      const list = previous.favorites
      const favorites = list.includes(id) ? list.filter(value => value !== id) : [...list, id]
      return { ...previous, favorites }
    })
  }

  function clear() {
    setShop(previous => ({ ...previous, items: [], promo: '' }))
  }

  function setPromo(promo) {
    setShop(previous => ({ ...previous, promo }))
  }

  const count = shop.items.reduce((sum, row) => sum + row.quantity, 0)
  return (
    <ShopContext.Provider value={{ ...shop, count, add, change, clear, setPromo, toggleFavorite }}>
      <p ref={warning} hidden role="alert">Браузер не сохранил корзину и избранное.</p>
      {children}
      <Snackbar open={Boolean(notice)} autoHideDuration={2000} message={notice}
        onClose={() => setNotice('')} />
    </ShopContext.Provider>
  )
}
