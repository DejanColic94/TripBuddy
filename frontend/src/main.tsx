import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { Analytics } from '@vercel/analytics/react'
import './index.css'
import App from './App.tsx'
import { applyTheme, resolveInitialTheme } from './hooks/useTheme.ts'
import './i18n.ts'
import { sanitizeAnalyticsEvent } from './config/analytics.ts'

applyTheme(resolveInitialTheme())

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
    {import.meta.env.PROD && <Analytics beforeSend={sanitizeAnalyticsEvent} />}
  </StrictMode>,
)
