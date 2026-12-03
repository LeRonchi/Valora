import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { WHATSAPP_IS_PLACEHOLDER } from './lib/site-config'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)

if (WHATSAPP_IS_PLACEHOLDER) {
  console.warn('⚠️ O número de WhatsApp ainda é provisório. Não publique o site assim.')
}
