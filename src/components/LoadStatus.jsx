import { Alert, Button, CircularProgress, Stack } from '@mui/material'

export default function LoadStatus({ error, retry }) {
  if (error) {
    return (
      <Alert severity="error" className="load-status">
        {error}
        <Button onClick={retry} color="inherit" variant="outlined" sx={{ display: 'block', mt: 1 }}>
          Попробовать снова
        </Button>
      </Alert>
    )
  }

  return (
    <Stack role="status" className="load-status" spacing={2} sx={{ py: 4, alignItems: 'center' }}>
      <CircularProgress size={32} aria-label="Загрузка" />
      <span>Загружаем данные о турах…</span>
    </Stack>
  )
}
