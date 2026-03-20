import React from 'react'
import ReactDOM from 'react-dom/client'
import { CssBaseline, ThemeProvider } from '@mui/material'
import App from './App.jsx'
import './styles/index.css'
import { muiTheme } from './theme/muiTheme'

function initTheme() {
  const root = document.documentElement
  const stored = window.localStorage.getItem('dealer-theme')

  if (stored === 'dark') {
    root.classList.add('dark')
    return
  }

  if (stored === 'light') {
    root.classList.remove('dark')
    return
  }

  // Default to dark mode for this design while keeping light-ready architecture.
  root.classList.add('dark')
}

initTheme()

ReactDOM.createRoot(document.getElementById('app')).render(
  <React.StrictMode>
    <ThemeProvider theme={muiTheme}>
      <CssBaseline />
      <App />
    </ThemeProvider>
  </React.StrictMode>,
)

