import { createContext, useCallback, useContext, useMemo, useState } from 'react'

const IntroContext = createContext({ introDone: true, finishIntro: () => {} })
const SEEN_KEY = 'intro-seen'

function shouldPlayIntro() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false
  try {
    return sessionStorage.getItem(SEEN_KEY) !== '1'
  } catch {
    return true
  }
}

export function IntroProvider({ children }) {
  const [introDone, setIntroDone] = useState(() => !shouldPlayIntro())

  const finishIntro = useCallback(() => {
    try {
      sessionStorage.setItem(SEEN_KEY, '1')
    } catch {
      /* storage unavailable: ignore */
    }
    setIntroDone(true)
  }, [])

  const value = useMemo(() => ({ introDone, finishIntro }), [introDone, finishIntro])

  return <IntroContext.Provider value={value}>{children}</IntroContext.Provider>
}

export const useIntro = () => useContext(IntroContext)