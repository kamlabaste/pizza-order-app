import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from "./App";
import "./css/style.css";
import "@fontsource/playfair-display/700.css";

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
