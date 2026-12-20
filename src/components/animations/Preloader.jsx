import { useEffect } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { useIntro } from '../../context/IntroContext'
import { EASE_OUT } from '../../utils/motion'

export default function Preloader() {
  const { introDone, finishIntro } = useIntro()

  useEffect(() => {
    if (introDone) return
    const html = document.documentElement
    const previous = html.style.overflow
    html.style.overflow = 'hidden'
    return () => {
      html.style.overflow = previous
    }
  }, [introDone])

  return (
    <AnimatePresence>
      {!introDone && (
        <motion.div
          key="preloader"
          role="status"
          aria-live="polite"
          exit={{ y: '-100%' }}
          transition={{ duration: 0.8, ease: EASE_OUT }}
          className="fixed inset-0 z-[100] grid place-items-center bg-slate-950 text-white"
        >
          <span className="sr-only">Loading portfolio</span>

          <div className="w-56 text-center" aria-hidden="true">
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: EASE_OUT }}
              className="text-3xl font-bold tracking-tight"
            >
              Portfolio<span className="text-emerald-500">.</span>
            </motion.p>

            <div className="mt-6 h-px w-full overflow-hidden bg-white/15">
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 1, ease: 'easeInOut', delay: 0.15 }}
                onAnimationComplete={finishIntro}
                className="h-full origin-left bg-emerald-500"
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}