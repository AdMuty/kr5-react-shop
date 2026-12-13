import { createTheme } from '@mui/material/styles'

export const muiTheme = createTheme({
  palette: {
    primary: { main: '#075a91' },
    secondary: { main: '#087254' },
    background: { default: '#eef4f5', paper: '#fff' },
    text: { primary: '#20394b', secondary: '#526573' },
  },
  typography: {
    fontFamily: 'Arial, sans-serif',
    button: { textTransform: 'none', fontWeight: 700, fontSize: '1rem' },
  },
  shape: { borderRadius: 9 },
  components: {
    MuiButton: {
      defaultProps: { disableElevation: true },
      styleOverrides: {
        root: {
          minHeight: 44,
          '&.Mui-focusVisible': { outline: '3px solid #075a91', outlineOffset: 3 },
        },
      },
    },
  },
})
