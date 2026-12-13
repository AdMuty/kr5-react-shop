import { createTheme } from '@mui/material/styles'

export const muiTheme = createTheme({
  palette: {
    primary: { main: '#075e9b' },
    secondary: { main: '#087254' },
    background: { default: '#f5f8fb', paper: '#fff' },
    text: { primary: '#102c47', secondary: '#516475' },
  },
  typography: {
    fontFamily: 'Arial, sans-serif',
    button: { textTransform: 'none', fontWeight: 700, fontSize: '1rem' },
  },
  shape: { borderRadius: 12 },
  components: {
    MuiButton: {
      defaultProps: { disableElevation: true },
      styleOverrides: {
        root: {
          minHeight: 44,
          '&.Mui-focusVisible': { outline: '3px solid #075e9b', outlineOffset: 3 },
        },
      },
    },
  },
})
