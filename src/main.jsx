import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import './smartvote.css'
import SmartVoteApp from './SmartVoteApp.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode><SmartVoteApp /></StrictMode>,
)
