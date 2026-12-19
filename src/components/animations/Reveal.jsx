import { motion } from 'motion/react'
import { EASE_OUT, fadeUp } from '../../utils/motion'

const viewport = { once: true, margin: '-80px' }

export function Reveal({ children, delay = 0, y = 28, as = 'div', className = '' }) {
  const Tag = motion[as]
  return (
    <Tag
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={viewport}
      transition={{ duration: 0.7, ease: EASE_OUT, delay }}
    >
      {children}
    </Tag>
  )
}

export function Stagger({ children, gap = 0.08, as = 'div', className = '' }) {
  const Tag = motion[as]
  return (
    <Tag
      className={className}
      variants={{ hidden: {}, show: { transition: { staggerChildren: gap } } }}
      initial="hidden"
      whileInView="show"
      viewport={viewport}
    >
      {children}
    </Tag>
  )
}

export function StaggerItem({ children, as = 'div', className = '' }) {
  const Tag = motion[as]
  return (
    <Tag className={className} variants={fadeUp}>
      {children}
    </Tag>
  )
}