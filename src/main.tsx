import React from 'react'
import ReactDOM from 'react-dom/client'
import { applyTheme, getStoredTheme } from './theme'
import './styles/global.css'
import App from './App'

applyTheme(getStoredTheme())

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)