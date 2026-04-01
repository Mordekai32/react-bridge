import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
//import App from './App.jsx'
//import MordekaiCard from './components/Home.jsx'
import Counter from './components/Count'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Counter/>
  </StrictMode>,
)
