import { motion } from 'motion/react'
import { Reveal } from '../animations/Reveal'
import SplitHeading from '../animations/SplitHeading'
import { EASE_OUT } from '../../utils/motion'

export default function SectionHeading({ eyebrow, title, description }) {
  return (
    <div className="max-w-2xl">
      <Reveal>
        <p className="text-sm font-semibold uppercase tracking-widest text-emerald-500">{eyebrow}</p>
      </Reveal>

      <SplitHeading className="mt-2 text-3xl font-bold sm:text-4xl">{title}</SplitHeading>

      <motion.div
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, ease: EASE_OUT, delay: 0.2 }}
        className="mt-4 h-1 w-16 origin-left rounded-full bg-linear-to-r from-emerald-400 to-cyan-400"
      />

      {description && (
        <Reveal delay={0.15}>
          <p className="mt-4 text-slate-600 dark:text-slate-400">{description}</p>
        </Reveal>
      )}
    </div>
  )
}