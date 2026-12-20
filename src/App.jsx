import { useLocation } from 'react-router-dom'
import AppRoutes from './routes/AppRoutes'
import SmoothScroll from './components/animations/SmoothScroll'
import Preloader from './components/animations/Preloader'
import CustomCursor from './components/animations/CustomCursor'

export default function App() {
  const isAdmin = useLocation().pathname.startsWith('/admin')

  return (
    <>
      {!isAdmin && <SmoothScroll />}
      {!isAdmin && <CustomCursor />}
      {!isAdmin && <Preloader />}
      <AppRoutes />
    </>
  )
}