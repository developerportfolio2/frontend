import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { AnimatePresence, motion } from 'motion/react'
import { Download, Mail, MapPin, Send } from 'lucide-react'
import Section from '../common/Section'
import SectionHeading from '../common/SectionHeading'
import { Reveal } from '../animations/Reveal'
import Magnetic from '../animations/Magnetic'
import SpotlightCard from '../animations/SpotlightCard'
import useFetch from '../../hooks/useFetch'
import { getSocialLinks, resumeUrl, sendContact } from '../../services/portfolioService'

const schema = z.object({
  name: z.string().trim().min(2, 'Please enter your name'),
  email: z.email('Enter a valid email address'),
  subject: z.string().trim().min(3, 'Subject is too short'),
  message: z.string().trim().min(10, 'Message must be at least 10 characters').max(5000, 'Message is too long'),
  website: z.string().optional(),
})

const inputClass =
  'w-full rounded-xl border border-slate-300 bg-white/70 px-4 py-3 text-sm outline-none transition focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/15 aria-invalid:border-red-500 dark:border-white/15 dark:bg-white/5'

function Field({ id, label, error, children }) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-sm font-medium">
        {label}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} role="alert" className="mt-1 text-sm text-red-500">
          {error}
        </p>
      )}
    </div>
  )
}

function SuccessCheck() {
  return (
    <svg viewBox="0 0 52 52" className="h-20 w-20 text-emerald-500" aria-hidden="true">
      <motion.circle
        cx="26" cy="26" r="24" fill="none" stroke="currentColor" strokeWidth="2"
        initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.6 }}
      />
      <motion.path
        d="M14 27l8 8 16-17" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"
        initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.5, delay: 0.5 }}
      />
    </svg>
  )
}

export default function Contact({ profile }) {
  const { data: socialLinks } = useFetch(getSocialLinks, [])
  const [sent, setSent] = useState(false)
  const [serverError, setServerError] = useState('')

  const {
    register,
    handleSubmit,
    reset,
    setError,
    formState: { errors, isSubmitting },
  } = useForm({ resolver: zodResolver(schema), defaultValues: { name: '', email: '', subject: '', message: '', website: '' } })

  const onSubmit = async (values) => {
    setServerError('')
    try {
      await sendContact(values)
      reset()
      setSent(true)
    } catch (err) {
      const status = err.response?.status
      if (status === 422) {
        Object.entries(err.response.data.errors ?? {}).forEach(([field, messages]) =>
          setError(field, { message: messages[0] }),
        )
      } else if (status === 429) {
        setServerError('You have sent several messages recently. Please try again in a few minutes.')
      } else {
        setServerError('Could not send your message. Please try again, or email me directly.')
      }
    }
  }

  const describe = (name) => (errors[name] ? `${name}-error` : undefined)

  return (
    <Section id="contact" alt>
      <SectionHeading eyebrow="Contact" title="Let's work together" description="Have an opportunity or a question? Send me a message." />

      <div className="mt-12 grid gap-12 lg:grid-cols-[1fr_1.2fr]">
        <Reveal className="space-y-6">
          <a href={`mailto:${profile.email}`} className="flex items-center gap-3 hover:text-emerald-500">
            <Mail className="text-emerald-500" size={20} /> {profile.email}
          </a>

          {profile.location && (
            <p className="flex items-center gap-3 text-slate-600 dark:text-slate-300">
              <MapPin className="text-emerald-500" size={20} /> {profile.location}
            </p>
          )}

          {profile.has_resume && (
            <Magnetic>
              <a
                href={resumeUrl('download')}
                className="inline-flex items-center gap-2 rounded-xl border border-slate-300 px-5 py-3 text-sm font-medium transition-colors hover:border-emerald-500 hover:text-emerald-500 dark:border-white/20"
              >
                <Download size={16} /> Download Resume
              </a>
            </Magnetic>
          )}

          {socialLinks?.length > 0 && (
            <ul className="flex flex-wrap gap-3">
              {socialLinks.map((link) => (
                <li key={link.platform}>
                  <a
                    href={link.url}
                    target={link.url.startsWith('mailto:') ? undefined : '_blank'}
                    rel="noopener noreferrer"
                    className="rounded-full border border-slate-200 px-4 py-1.5 text-sm text-slate-600 transition-colors hover:border-emerald-500 hover:text-emerald-500 dark:border-white/15 dark:text-slate-300"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          )}
        </Reveal>

        <Reveal delay={0.1}>
          <SpotlightCard className="glass rounded-2xl p-6 sm:p-8">
            <AnimatePresence mode="wait" initial={false}>
              {sent ? (
                <motion.div
                  key="success"
                  role="status"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  className="flex flex-col items-center py-10 text-center"
                >
                  <SuccessCheck />
                  <h3 className="mt-4 text-xl font-semibold">Message sent</h3>
                  <p className="mt-1 text-slate-600 dark:text-slate-400">Thanks! I&apos;ll get back to you soon.</p>
                  <button type="button" onClick={() => setSent(false)} className="mt-6 text-sm text-emerald-500 hover:underline">
                    Send another message
                  </button>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  onSubmit={handleSubmit(onSubmit)}
                  noValidate
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="space-y-5"
                >
                  <div className="grid gap-5 sm:grid-cols-2">
                    <Field id="name" label="Name" error={errors.name?.message}>
                      <input id="name" autoComplete="name" aria-invalid={!!errors.name} aria-describedby={describe('name')} className={inputClass} {...register('name')} />
                    </Field>
                    <Field id="email" label="Email" error={errors.email?.message}>
                      <input id="email" type="email" autoComplete="email" aria-invalid={!!errors.email} aria-describedby={describe('email')} className={inputClass} {...register('email')} />
                    </Field>
                  </div>

                  <Field id="subject" label="Subject" error={errors.subject?.message}>
                    <input id="subject" aria-invalid={!!errors.subject} aria-describedby={describe('subject')} className={inputClass} {...register('subject')} />
                  </Field>

                  <Field id="message" label="Message" error={errors.message?.message}>
                    <textarea id="message" rows={5} aria-invalid={!!errors.message} aria-describedby={describe('message')} className={`${inputClass} resize-y`} {...register('message')} />
                  </Field>

                  <div className="absolute -left-[9999px]" aria-hidden="true">
                    <label>
                      Website
                      <input tabIndex={-1} autoComplete="off" {...register('website')} />
                    </label>
                  </div>

                  {serverError && (
                    <p role="alert" className="rounded-lg bg-red-500/10 p-3 text-sm text-red-600 dark:text-red-400">
                      {serverError}
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="inline-flex items-center gap-2 rounded-xl bg-emerald-500 px-6 py-3 font-medium text-white shadow-lg shadow-emerald-500/25 transition hover:bg-emerald-600 disabled:cursor-not-allowed disabled:opacity-70"
                  >
                    {isSubmitting ? (
                      <>
                        <span className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
                        Sending...
                      </>
                    ) : (
                      <>
                        Send message <Send size={16} />
                      </>
                    )}
                  </button>
                </motion.form>
              )}
            </AnimatePresence>
          </SpotlightCard>
        </Reveal>
      </div>
    </Section>
  )
}