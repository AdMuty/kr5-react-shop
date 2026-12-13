import { useRef, useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { AppBar, Toolbar, Box, Button } from '@mui/material'
import useShop from '../hooks/useShop'

export default function Header() {
  const { count, favorites } = useShop()
  const [open, setOpen] = useState(false)
  const toggle = useRef(null)
  function close() {
    setOpen(false)
  }

  return (
    <AppBar position="sticky" color="transparent" elevation={0} className="site-header"
      onKeyDown={event => {
        if (event.key === 'Escape' && open) {
          close()
          toggle.current.focus()
        }
      }}>
      <Toolbar disableGutters className="header-inner">
        <Link className="brand" to="/" onClick={close}>TURIST bezgranits</Link>
        <Button ref={toggle} className="menu-toggle" variant="outlined" aria-expanded={open}
          aria-controls="navigation" onClick={() => setOpen(!open)}>
          {open ? 'Закрыть' : 'Меню'}
        </Button>
        <Box component="nav" className={open ? 'expanded' : ''} id="navigation"
          aria-label="Основная навигация" onClick={close}>
          <Button component={NavLink} to="/" end>Главная</Button>
          <Button component={NavLink} to="/catalog">Каталог</Button>
          <Button component={NavLink} to="/cart">Корзина ({count})</Button>
          <Button component={NavLink} to="/favorites">Избранное ({favorites.length})</Button>
          <Button component={NavLink} to="/contacts">Контакты</Button>
          <Button component={NavLink} to="/order">Заявка</Button>
        </Box>
      </Toolbar>
    </AppBar>
  )
}
