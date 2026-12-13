import { Link } from 'react-router-dom'
import {
  Card, CardContent, CardMedia, CardActions, Stack, Chip, Typography, Button,
} from '@mui/material'
import StarRounded from '@mui/icons-material/StarRounded'
import ProductPrice from './ProductPrice'

export default function ProductCard({ product, onAddToCart }) {
  const { id, title, image, description, rating, isAvailable } = product
  return (
    <Card component="article" elevation={0} sx={{
      display: 'flex', flexDirection: 'column', borderRadius: 1.5,
      boxShadow: '0 4px 20px #193c6010',
    }}>
      {image && <CardMedia component="img" image={image} alt={title} sx={{ aspectRatio: '1.85' }} />}
      <CardContent sx={{ display: 'flex', flexDirection: 'column', flex: 1, p: 2.5 }}>
        <Stack direction="row" sx={{ justifyContent: 'space-between', alignItems: 'center' }}>
          <Chip label={isAvailable ? 'Есть места' : 'Мест нет'} size="small"
            color={isAvailable ? 'secondary' : 'error'} variant="outlined" />
          <Stack direction="row" sx={{ alignItems: 'center' }} role="img" aria-label={`Рейтинг ${rating} из 5`}>
            <StarRounded sx={{ color: '#df8a00' }} />
            <strong>{rating.toLocaleString('ru-RU')}</strong>
          </Stack>
        </Stack>
        <Typography component="h3" variant="h5" sx={{ fontWeight: 700, mt: 1.5, mb: 0.75 }}>
          {title}
        </Typography>
        <Typography color="text.secondary" sx={{ mb: 2 }}>{description}</Typography>
        <ProductPrice product={product} />
      </CardContent>
      <CardActions disableSpacing sx={{ px: 2.5, pt: 0, pb: 2.5, gap: 1, flexWrap: 'wrap' }}>
        <Button component={Link} to={`/catalog/${id}`} aria-label={`Подробнее: ${title}`}
          variant="outlined" sx={{ flex: '1 1 110px', px: 1 }}>Подробнее</Button>
        {onAddToCart && (
          <Button variant="contained" disabled={!isAvailable} sx={{ flex: '1 1 110px', px: 1 }}
            aria-label={isAvailable ? `Добавить: ${title}` : `Нет мест: ${title}`}
            onClick={() => onAddToCart(product)}>
            {isAvailable ? 'Добавить' : 'Нет мест'}
          </Button>
        )}
      </CardActions>
    </Card>
  )
}
