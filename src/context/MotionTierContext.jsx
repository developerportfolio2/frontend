import { createContext, useContext, useEffect, useState } from 'react'

const MotionTierContext = createContext('full')

const LOW_END_CORES = 2
const LOW_END_MEMORY_GB = 2

function detectTier() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return 'none'

  const saveData = navigator.connection?.saveData === true
  const lowCpu = (navigator.hardwareConcurrency ?? 8) <= LOW_END_CORES
  const lowMemory = (navigator.deviceMemory ?? 8) <= LOW_END_MEMORY_GB
  const small = window.matchMedia('(max-width: 767px)').matches
  const touch = window.matchMedia('(pointer: coarse)').matches

  return saveData || lowCpu || lowMemory || small || touch ? 'lite' : 'full'
}

export function MotionTierProvider({ children }) {
  const [tier, setTier] = useState(detectTier)

  useEffect(() => {
    const queries = ['(prefers-reduced-motion: reduce)', '(max-width: 767px)', '(pointer: coarse)'].map((q) =>
      window.matchMedia(q),
    )
    const update = () => setTier(detectTier())

    queries.forEach((q) => q.addEventListener('change', update))
    return () => queries.forEach((q) => q.removeEventListener('change', update))
  }, [])

  return <MotionTierContext.Provider value={tier}>{children}</MotionTierContext.Provider>
}

export const useMotionTier = () => useContext(MotionTierContext)
export const useFullMotion = () => useContext(MotionTierContext) === 'full'