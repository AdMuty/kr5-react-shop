import { TextField } from '@mui/material'

export default function FormField({ name, as = 'input', error, ...props }) {
  return (
    <TextField
      {...props}
      id={`order-${name}`}
      name={name}
      fullWidth
      multiline={as === 'textarea'}
      rows={as === 'textarea' ? 4 : undefined}
      error={Boolean(error)}
      helperText={error}
    />
  )
}
