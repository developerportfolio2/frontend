import { lazy, Suspense, useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import useFetch from '../../hooks/useFetch'
import { getProfile } from '../../services/portfolioService'
import PageLoader from '../../components/common/PageLoader'
import ErrorMessage from '../../components/common/ErrorMessage'
import Hero from '../../components/sections/Hero'

const About = lazy(() => import('../../components/sections/About'))
const Skills = lazy(() => import('../../components/sections/Skills'))
const FeaturedProjects = lazy(() => import('../../components/sections/FeaturedProjects'))
const Journey = lazy(() => import('../../components/sections/Journey'))
const Certificates = lazy(() => import('../../components/sections/Certificates'))
const Contact = lazy(() => import('../../components/sections/Contact'))

export default function Home() {
  const { data: profile, loading, error } = useFetch(getProfile, [])
  const { hash } = useLocation()

  // Scroll to #section links (the sections load lazily, so retry briefly).
  useEffect(() => {
    if (!profile || !hash) return
    const id = hash.slice(1)
    let tries = 0
    const timer = setInterval(() => {
      const el = document.getElementById(id)
      if (el || ++tries > 20) {
        clearInterval(timer)
        el?.scrollIntoView({ behavior: 'smooth' })
      }
    }, 150)
    return () => clearInterval(timer)
  }, [profile, hash])

  if (loading) return <PageLoader />
  if (error) return <ErrorMessage />

  return (
    <>
      <title>{`${profile.full_name} | ${profile.title}`}</title>
      <meta name="description" content={profile.short_intro ?? `${profile.full_name}, ${profile.title}`} />

      <Hero profile={profile} />
      <Suspense fallback={null}>
        <About profile={profile} />
        <Skills />
        <FeaturedProjects />
        <Journey />
        <Certificates />
        <Contact profile={profile} />
      </Suspense>
    </>
  )
}