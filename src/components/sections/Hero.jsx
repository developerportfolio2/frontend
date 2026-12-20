import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'motion/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import { ArrowRight, ChevronDown, Download } from 'lucide-react'
import Magnetic from '../animations/Magnetic'
import TypingText from '../animations/TypingText'
import useFetch from '../../hooks/useFetch'
import { useIntro } from '../../context/IntroContext'
import { useMotionTier } from '../../context/MotionTierContext'
import { getSocialLinks, resumeUrl } from '../../services/portfolioService'
import { EASE_OUT, fadeUp, staggerContainer, wordReveal, wordsContainer } from '../../utils/motion'

gsap.registerPlugin(ScrollTrigger, useGSAP)

// Two bright lights with fading tails, running around the avatar border.
const LIGHTS =
  'conic-gradient(from 0deg, transparent 0%, #10b981 20%, #67e8f9 25%, transparent 25.2%, transparent 50%, #10b981 70%, #67e8f9 75%, transparent 75.2%, transparent 100%)'

const BADGES = [
  { label: 'Laravel', pos: '-left-6 top-10', delay: 0 },
  { label: 'React', pos: '-right-6 top-1/3', delay: 1 },
  { label: 'Spring Boot', pos: '-bottom-4 left-10', delay: 2 },
]

// Edit these to match the roles you want to show.
const ROLES = ['Full-Stack Developer', 'Laravel Developer', 'React Developer', 'Spring Boot Developer']

function Avatar({ profile, reduce, introDone }) {
  const initials = profile.full_name
    .split(' ')
    .map((word) => word[0])
    .slice(0, 2)
    .join('')
    .toUpperCase()

  return (
    <motion.div
      animate={introDone && !reduce ? { y: [0, -12, 0] } : undefined}
      transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
      className="relative mx-auto w-64 sm:w-80 lg:w-96"
    >
      {/* Soft background glow */}
      <div
        className="absolute -inset-2 rounded-[2rem] bg-linear-to-br from-emerald-400 to-cyan-500 opacity-60 blur-2xl"
        aria-hidden="true"
      />

      {!reduce && (
        <>
          {/* Floor shadow (shrinks while the card floats up) */}
          <div className="spin-orbit absolute -inset-10" aria-hidden="true">
            <span className="absolute left-1/2 top-0 h-2.5 w-2.5 -translate-x-1/2 rounded-full bg-emerald-400 shadow-[0_0_14px_#34d399]" />
            <span className="absolute bottom-0 left-1/2 h-2 w-2 -translate-x-1/2 rounded-full bg-cyan-400 shadow-[0_0_12px_#22d3ee]" />
          </div>

          {/* Light glow (the shadow of the running lights) */}
          <div className="absolute -inset-4 overflow-hidden rounded-[2.5rem] opacity-90 blur-xl" aria-hidden="true">
            <div className="spin-lights absolute -inset-1/2" style={{ background: LIGHTS }} />
          </div>

          {/* Sharp running lights */}
          <div className="absolute -inset-[5px] overflow-hidden rounded-[2.2rem]" aria-hidden="true">
            <div className="spin-lights absolute -inset-1/2" style={{ background: LIGHTS }} />
          </div>

          {/* Pulse rings */}
          {[0, 1].map((i) => (
            <motion.span
              key={i}
              aria-hidden="true"
              className="absolute inset-0 rounded-[2rem] border border-emerald-400/40"
              animate={{ scale: [1, 1.18], opacity: [0.6, 0] }}
              transition={{ duration: 3, repeat: Infinity, ease: 'easeOut', delay: i * 1.5 }}
            />
          ))}

          {/* Orbiting dots */}
          <motion.div
            className="absolute -inset-10"
            aria-hidden="true"
            animate={{ rotate: 360 }}
            transition={{ duration: 14, repeat: Infinity, ease: 'linear' }}
          >
            <span className="absolute left-1/2 top-0 h-2.5 w-2.5 -translate-x-1/2 rounded-full bg-emerald-400 shadow-[0_0_14px_#34d399]" />
            <span className="absolute bottom-0 left-1/2 h-2 w-2 -translate-x-1/2 rounded-full bg-cyan-400 shadow-[0_0_12px_#22d3ee]" />
          </motion.div>

          {/* Floating tech badges */}
          {BADGES.map(({ label, pos, delay }) => (
            <motion.span
              key={label}
              aria-hidden="true"
              className={`absolute z-10 rounded-full border border-white/15 bg-slate-900/70 px-3 py-1 text-xs font-medium text-emerald-300 backdrop-blur ${pos}`}
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut', delay }}
            >
              {label}
            </motion.span>
          ))}
        </>
      )}

      <motion.div
        initial={reduce ? false : { clipPath: 'inset(100% 0% 0% 0%)' }}
        animate={introDone ? { clipPath: 'inset(0% 0% 0% 0%)' } : undefined}
        transition={{ duration: 1.1, ease: EASE_OUT, delay: 0.3 }}
        className="relative aspect-square overflow-hidden rounded-[2rem] border border-white/20 bg-slate-200 shadow-[0_0_40px_rgba(16,185,129,0.35)] dark:bg-slate-900"
      >
        {profile.avatar_url ? (
          <motion.img
            src={profile.avatar_url}
            alt={`Portrait of ${profile.full_name}`}
            width={640}
            height={640}
            fetchPriority="high"
            decoding="async"
            className="h-full w-full object-cover"
            initial={reduce ? false : { scale: 1.25 }}
            animate={introDone ? { scale: 1 } : undefined}
            transition={{ duration: 1.4, ease: EASE_OUT, delay: 0.3 }}
          />
        ) : (
          <div className="grid h-full place-items-center text-7xl font-bold text-emerald-500">{initials}</div>
        )}
      </motion.div>
    </motion.div>
  )
}

export default function Hero({ profile }) {
  const sectionRef = useRef(null)
  const tier = useMotionTier()
  const reduce = tier === 'none'
  const { introDone } = useIntro()
  const { data: socialLinks } = useFetch(getSocialLinks, [])

  useGSAP(
    () => {
      if (tier !== 'full') return

      const scrollTrigger = () => ({
        trigger: sectionRef.current,
        start: 'top top',
        end: 'bottom top',
        scrub: 0.6,
      })

      gsap.to('[data-parallax="content"]', { yPercent: -10, ease: 'none', scrollTrigger: scrollTrigger() })
      gsap.to('[data-parallax="avatar"]', { yPercent: -22, ease: 'none', scrollTrigger: scrollTrigger() })
    },
    { scope: sectionRef, dependencies: [tier], revertOnUpdate: true },
  )

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative min-h-[calc(100svh-4rem)] overflow-hidden"
      aria-labelledby="hero-heading"
    >
      <div className="relative z-10 mx-auto grid min-h-[calc(100svh-4rem)] max-w-6xl items-center gap-12 px-4 py-16 sm:px-6 lg:grid-cols-[1.2fr_1fr]">
        <div data-parallax="content">
          <motion.div variants={staggerContainer} initial="hidden" animate={introDone ? 'show' : 'hidden'}>
            <motion.p variants={fadeUp} className="font-medium text-emerald-500">
              Hello, I&apos;m
            </motion.p>

            <motion.h1
              id="hero-heading"
              variants={wordsContainer}
              className="mt-2 text-4xl font-bold leading-tight sm:text-6xl"
            >
              {profile.full_name.split(' ').map((word, i) => (
                <span key={i} className="mr-[0.25em] inline-block overflow-hidden pb-1 align-bottom">
                  <motion.span variants={wordReveal} className="inline-block">
                    {word}
                  </motion.span>
                </span>
              ))}
            </motion.h1>

            <motion.p variants={fadeUp} className="mt-3 text-xl text-slate-600 dark:text-slate-300 sm:text-2xl">
              <TypingText words={ROLES} className="text-emerald-500" />
            </motion.p>

            {profile.short_intro && (
              <motion.p variants={fadeUp} className="mt-6 max-w-xl text-slate-600 dark:text-slate-400">
                {profile.short_intro}
              </motion.p>
            )}

            <motion.div variants={fadeUp} className="mt-8 flex flex-wrap items-center gap-4">
              <Magnetic>
                <Link
                  to="/projects"
                  className="group inline-flex items-center gap-2 rounded-xl bg-emerald-500 px-6 py-3 font-medium text-white shadow-lg shadow-emerald-500/25 transition-colors hover:bg-emerald-600"
                >
                  View Projects
                  <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
                </Link>
              </Magnetic>

              {profile.has_resume && (
                <Magnetic>
                  <a
                    href={resumeUrl('download')}
                    className="inline-flex items-center gap-2 rounded-xl border border-slate-300 px-6 py-3 font-medium transition-colors hover:border-emerald-500 hover:text-emerald-500 dark:border-white/20"
                  >
                    <Download size={18} />
                    Download CV
                  </a>
                </Magnetic>
              )}
            </motion.div>

            {profile.has_resume && (
              <motion.p variants={fadeUp} className="mt-3 text-sm">
                <a
                  href={resumeUrl('view')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-slate-500 underline-offset-4 hover:text-emerald-500 hover:underline"
                >
                  Open CV in a new tab
                </a>
              </motion.p>
            )}

            {socialLinks?.length > 0 && (
              <motion.ul variants={fadeUp} className="mt-8 flex flex-wrap gap-3">
                {socialLinks.map((link) => {
                  const disabled = link.platform.toLowerCase() === 'linkedin'

                  return (
                    <li key={link.platform}>
                      {disabled ? (
                        <span
                          aria-disabled="true"
                          className="cursor-not-allowed rounded-full border border-slate-200 px-4 py-1.5 text-sm text-slate-400 opacity-60 dark:border-white/15"
                        >
                          {link.label}
                        </span>
                      ) : (
                        <a
                          href={link.url}
                          target={link.url.startsWith('mailto:') ? undefined : '_blank'}
                          rel="noopener noreferrer"
                          className="rounded-full border border-slate-200 px-4 py-1.5 text-sm text-slate-600 transition-colors hover:border-emerald-500 hover:text-emerald-500 dark:border-white/15 dark:text-slate-300"
                        >
                          {link.label}
                        </a>
                      )}
                    </li>
                  )
                })}
              </motion.ul>
            )}
          </motion.div>
        </div>

        <div data-parallax="avatar">
          <Avatar profile={profile} reduce={reduce} introDone={introDone} />
        </div>
      </div>

      {!reduce && (
        <div className="pointer-events-none absolute inset-x-0 bottom-6 hidden justify-center md:flex" aria-hidden="true">
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
            className="text-slate-400"
          >
            <ChevronDown />
          </motion.div>
        </div>
      )}
    </section>
  )
}