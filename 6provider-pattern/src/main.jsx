import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import ThemeProvider from './provider/ThemeProvider.jsx'
import BrandProvider from './provider/BrandProvider.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ThemeProvider>
      <BrandProvider>
        <App />
    </BrandProvider>
    </ThemeProvider>
  </StrictMode>,
)
