import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { enforceHTTPS, checkSecurityContext } from './utils/security'

// Enforce HTTPS in production
enforceHTTPS();

// Check and log security context
checkSecurityContext();

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
