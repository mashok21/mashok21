import { hydrateRoot, createRoot } from 'react-dom/client'
import { Analytics } from '@vercel/analytics/react'
import App from './App'
import './styles/global.css'
import './styles/editorial.css'
const root = document.getElementById('root')
const path = root.dataset.route || location.pathname.replace(/\/$/, '') || '/'
const app = (
  <>
    <App path={path} />
    <Analytics />
  </>
)
if (root.firstChild) hydrateRoot(root, app)
else createRoot(root).render(app)
