import { lazy, Suspense, useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import useFetch from '../../hooks/useFetch'
import { getProfile } from '../../services/portfolioService'
import { useIntro } from '../../context/IntroContext'
import { scrollToId } from '../../utils/smoothScroll'
import PageLoader from '../../components/common/PageLoader'
import ErrorMessage from '../../components/common/ErrorMessage'
import Hero from '../../components/sections/Hero'
import TechMarquee from '../../components/sections/TechMarquee'
import Seo, { PersonSchema } from '../../components/common/Seo'

const About = lazy(() => import('../../components/sections/About'))
const Skills = lazy(() => import('../../components/sections/Skills'))
const FeaturedProjects = lazy(() => import('../../components/sections/FeaturedProjects'))
const Journey = lazy(() => import('../../components/sections/Journey'))
const Certificates = lazy(() => import('../../components/sections/Certificates'))
const Contact = lazy(() => import('../../components/sections/Contact'))

export default function Home() {
  const { data: profile, loading, error } = useFetch(getProfile, [])
  const { hash } = useLocation()
  const { introDone } = useIntro()

  // Scroll to #section links once the intro is over (sections load lazily, so retry briefly).
  useEffect(() => {
    if (!profile || !hash || !introDone) return
    let tries = 0
    const timer = setInterval(() => {
      if (scrollToId(hash.slice(1)) || ++tries > 20) clearInterval(timer)
    }, 150)
    return () => clearInterval(timer)
  }, [profile, hash, introDone])

  if (loading) return <PageLoader />
  if (error) return <ErrorMessage />

  return (
    <>
      <Seo
  title={`${profile.full_name} | ${profile.title}`}
  description={profile.short_intro ?? `${profile.full_name}, ${profile.title}`}
  image={profile.avatar_url}
/>
<PersonSchema profile={profile} />

      <Hero profile={profile} />
      <TechMarquee />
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