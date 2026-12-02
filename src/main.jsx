import React from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App.jsx'
import './styles.css'

// --- Observability hook point ---------------------------------------------
// Initialize your frontend observability SDK here, before rendering.
// e.g. initializeFaro({ url: '...', app: { name: 'sample-todo-app' } })
// ---------------------------------------------------------------------------

createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    <App />
  </BrowserRouter>
)
