import { Award, ExternalLink } from 'lucide-react'
import Section from '../common/Section'
import SectionHeading from '../common/SectionHeading'
import { Stagger, StaggerItem } from '../animations/Reveal'
import SpotlightCard from '../animations/SpotlightCard'
import useFetch from '../../hooks/useFetch'
import { getCertificates } from '../../services/portfolioService'
import { formatDate } from '../../utils/dates'

export default function Certificates() {
  const { data: certificates } = useFetch(getCertificates, [])

  if (!certificates?.length) return null

  return (
    <Section id="certifications">
      <SectionHeading eyebrow="Credentials" title="Certifications" />

      <Stagger className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {certificates.map((cert) => (
          <StaggerItem key={cert.id} className="h-full">
            <SpotlightCard className="glass h-full rounded-2xl p-6">
              <Award className="text-emerald-500" />
              <h3 className="mt-3 text-lg font-semibold">{cert.name}</h3>
              <p className="text-sm text-slate-600 dark:text-slate-400">{cert.issuer}</p>
              <p className="mt-1 text-xs text-slate-500">Issued {formatDate(cert.issue_date)}</p>

              <div className="mt-auto flex gap-4 pt-5 text-sm">
                {cert.verification_url && (
                  <a href={cert.verification_url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-emerald-500 hover:underline">
                    Verify <ExternalLink size={14} />
                  </a>
                )}
                {cert.file_url && (
                  <a href={cert.file_url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-emerald-500 hover:underline">
                    View certificate <ExternalLink size={14} />
                  </a>
                )}
              </div>
            </SpotlightCard>
          </StaggerItem>
        ))}
      </Stagger>
    </Section>
  )
}