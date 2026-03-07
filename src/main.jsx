import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

// Verificar que el root existe
const rootElement = document.getElementById('root')
if (!rootElement) {
  console.error('No se encontró el elemento #root')
  document.body.innerHTML = '<div style="color: white; padding: 2rem; background: #0f0f1a; min-height: 100vh;">Error: No se encontró el elemento #root</div>'
} else {
  try {
    const root = createRoot(rootElement)
    root.render(
      <StrictMode>
        <App />
      </StrictMode>
    )
    console.log('App renderizada correctamente')
  } catch (error) {
    console.error('Error al renderizar:', error)
    rootElement.innerHTML = `<div style="color: white; padding: 2rem; background: #0f0f1a; min-height: 100vh;">
      <h1>Error al renderizar</h1>
      <p>${error.message}</p>
      <pre>${error.stack}</pre>
    </div>`
  }
}
