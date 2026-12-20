import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { MotionConfig } from 'motion/react'
import 'lenis/dist/lenis.css'
import './index.css'
import App from './App.jsx'
import { ThemeProvider } from './context/ThemeContext.jsx'
import { MotionTierProvider } from './context/MotionTierContext.jsx'
import { IntroProvider } from './context/IntroContext.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <ThemeProvider>
        <MotionTierProvider>
          <IntroProvider>
            <MotionConfig reducedMotion="user">
              <App />
            </MotionConfig>
          </IntroProvider>
        </MotionTierProvider>
      </ThemeProvider>
    </BrowserRouter>
  </StrictMode>,
)