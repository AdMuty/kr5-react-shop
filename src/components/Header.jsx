import useShop from '../hooks/useShop'
import { Link, NavLink } from 'react-router-dom'
import { AppBar, Toolbar, Box, Button } from '@mui/material'
import NearMe from '@mui/icons-material/NearMe'

export default function Header() {
  const { count, favorites } = useShop()
  return (
    <AppBar position="static" color="transparent" elevation={0}>
      <Toolbar disableGutters className="site-header">
        <Link className="brand" to="/">
          <NearMe color="primary" fontSize="large" />
          TURIST <span>bezgranits</span>
        </Link>
        <Box component="nav" aria-label="Основная навигация">
          <Button component={NavLink} to="/" end>Главная</Button>
          <Button component={NavLink} to="/catalog">Каталог</Button>
          <Button component={NavLink} to="/cart">Корзина ({count})</Button>
          <Button component={NavLink} to="/favorites">Избранное ({favorites.length})</Button>
          <Button component={NavLink} to="/order">Заявка</Button>
        </Box>
      </Toolbar>
    </AppBar>
  )
}
