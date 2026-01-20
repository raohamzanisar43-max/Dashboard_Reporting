import React from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App'

// Remove scrollbars globally
const style = document.createElement('style')
style.textContent = `
  /* Hide scrollbars for Chrome, Safari and Opera */
  ::-webkit-scrollbar {
    display: none;
  }
  
  /* Hide scrollbars for IE, Edge and Firefox */
  html, body {
    -ms-overflow-style: none;  /* IE and Edge */
    scrollbar-width: none;  /* Firefox */
    overflow-x: hidden;
  }
  
  /* Ensure no horizontal scroll */
  * {
    box-sizing: border-box;
  }
`
document.head.appendChild(style)

createRoot(document.getElementById('root')).render(<App />)
