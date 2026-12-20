import { lazy, Suspense, useEffect } from 'react'
import { useLocation, useOutlet } from 'react-router-dom'
import { AnimatePresence, motion, useScroll, useSpring } from 'motion/react'
import Navbar from '../components/layout/Navbar'
import Footer from '../components/layout/Footer'
import PageLoader from '../components/common/PageLoader'
import { jumpToTop } from '../utils/smoothScroll'

const AnimatedBackground = lazy(() => import('../components/animations/AnimatedBackground'))

export default function MainLayout() {
  const { pathname, hash } = useLocation()
  const outlet = useOutlet()
  const { scrollYProgress } = useScroll()
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 28, restDelta: 0.001 })

  useEffect(() => {
    if (!hash) jumpToTop()
  }, [pathname, hash])

  return (
    <div className="flex min-h-screen flex-col">
      <div className="pointer-events-none fixed inset-0 -z-10">
          <Suspense fallback={null}>
            <AnimatedBackground />
          </Suspense>
        </div>
           
            {/* Top line: left to right */}
      <motion.div
        style={{ scaleX: progress }}
        className="fixed inset-x-0 top-0 z-[60] h-0.5 origin-left bg-linear-to-r from-emerald-400 to-cyan-400"
        aria-hidden="true"
      />

      

      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[70] focus:rounded-lg focus:bg-emerald-500 focus:px-4 focus:py-2 focus:text-white"
      >
        Skip to content
      </a>
      

      <Navbar />
      

      <main id="main" className="flex-1">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={pathname}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25 }}
          >
            <Suspense fallback={<PageLoader />}>{outlet}</Suspense>
          </motion.div>
        </AnimatePresence>
      </main>

      <Footer />
    </div>
  )
}