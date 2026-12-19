import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import Section from '../common/Section'
import SectionHeading from '../common/SectionHeading'
import ProjectCard from '../common/ProjectCard'
import { Reveal, Stagger, StaggerItem } from '../animations/Reveal'
import useFetch from '../../hooks/useFetch'
import { getProjects } from '../../services/portfolioService'

export default function FeaturedProjects() {
  const { data: projects } = useFetch((signal) => getProjects({ featured: 1, per_page: 6 }, signal), [])

  if (!projects?.length) return null

  return (
    <Section id="projects">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <SectionHeading eyebrow="Work" title="Featured Projects" description="Selected projects I've designed and built." />
        <Reveal>
          <Link to="/projects" className="inline-flex items-center gap-2 text-sm font-medium text-emerald-500 hover:underline">
            View all projects <ArrowRight size={16} />
          </Link>
        </Reveal>
      </div>

      <Stagger className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((project) => (
          <StaggerItem key={project.id} className="h-full">
            <ProjectCard project={project} />
          </StaggerItem>
        ))}
      </Stagger>
    </Section>
  )
}