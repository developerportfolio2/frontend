import { useEffect, useState } from 'react'
import { useReducedMotion } from 'motion/react'

export default function TypingText({
  words,
  typeSpeed = 70,
  deleteSpeed = 40,
  pause = 1600,
  className = '',
}) {
  const reduce = useReducedMotion()
  const [index, setIndex] = useState(0)
  const [text, setText] = useState('')
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    if (reduce) return

    const word = words[index]
    const finishedTyping = !deleting && text === word
    const finishedDeleting = deleting && text === ''
    const delay = finishedTyping ? pause : deleting ? deleteSpeed : typeSpeed

    const id = setTimeout(() => {
      if (finishedTyping) setDeleting(true)
      else if (finishedDeleting) {
        setDeleting(false)
        setIndex((i) => (i + 1) % words.length)
      } else {
        setText(word.slice(0, text.length + (deleting ? -1 : 1)))
      }
    }, delay)

    return () => clearTimeout(id)
  }, [text, deleting, index, words, reduce, typeSpeed, deleteSpeed, pause])

  return (
    <span className={`inline-block min-h-[1.5em] ${className}`}>
      <span className="sr-only">{words.join(', ')}</span>
      <span aria-hidden="true">
        {reduce ? words[0] : text}
        {!reduce && <span className="cursor-blink ml-0.5 inline-block w-[2px] bg-current align-middle">&nbsp;</span>}
      </span>
    </span>
  )
}