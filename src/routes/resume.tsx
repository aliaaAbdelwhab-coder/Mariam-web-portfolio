import { createFileRoute, Link } from '@tanstack/react-router'
import { allJobs, allEducations } from 'content-collections'
import { ArrowLeft } from 'lucide-react'

export const Route = createFileRoute('/resume')({
  component: Resume,
})

function Resume() {
  return (
    <div style={{ minHeight: '100vh', background: '#060918', padding: '2rem' }}>
      <div style={{ maxWidth: 860, margin: '0 auto', paddingTop: '5rem' }}>
        <Link
          to="/"
          style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', color: '#8894a8', textDecoration: 'none', fontSize: '0.85rem', marginBottom: '2rem', transition: 'color 0.2s' }}
          onMouseEnter={(e: React.MouseEvent<HTMLAnchorElement>) => { e.currentTarget.style.color = '#e8b86d' }}
          onMouseLeave={(e: React.MouseEvent<HTMLAnchorElement>) => { e.currentTarget.style.color = '#8894a8' }}
        >
          <ArrowLeft size={14} /> Back to portfolio
        </Link>

        {/* Header */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '2rem', marginBottom: '3rem', padding: '2rem', background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.07)', borderRadius: 16 }}>
          <img src="/headshot-on-white.jpg" alt="Mariam Alkhateeb" style={{ width: 100, height: 120, borderRadius: 12, objectFit: 'cover', flexShrink: 0 }} />
          <div>
            <h1 style={{ fontFamily: 'Syne, sans-serif', fontSize: '2rem', fontWeight: 800, color: '#f0ede8', marginBottom: '0.25rem', letterSpacing: '-0.02em' }}>Mariam Alkhateeb</h1>
            <p style={{ color: '#e8b86d', fontSize: '0.9rem', fontWeight: 500, marginBottom: '0.75rem' }}>Software Engineer · Computer Engineer</p>
            <p style={{ color: '#8894a8', fontSize: '0.85rem', lineHeight: 1.7, maxWidth: 500 }}>
              Results-oriented Computer Engineer and ECPC Finalist specializing in system architecture and algorithmic optimization. Experienced in designing scalable, end-to-end solutions including Blockchain-based registries and ERP modules.
            </p>
          </div>
        </div>

        {/* Experience */}
        <section style={{ marginBottom: '3rem' }}>
          <p style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '0.7rem', letterSpacing: '0.15em', textTransform: 'uppercase', color: '#e8b86d', marginBottom: '1.25rem' }}>Work Experience</p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {allJobs.map(job => (
              <div key={job.jobTitle} style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.07)', borderRadius: 12, padding: '1.25rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '0.375rem' }}>
                  <h3 style={{ fontFamily: 'Syne, sans-serif', fontWeight: 700, fontSize: '1rem', color: '#f0ede8' }}>{job.jobTitle}</h3>
                  <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '0.7rem', color: '#e8b86d' }}>
                    {job.startDate} — {job.endDate ?? 'Present'}
                  </span>
                </div>
                <p style={{ fontSize: '0.82rem', color: '#6ee7b7', marginBottom: '0.5rem' }}>{job.company} · {job.location}</p>
                <p style={{ fontSize: '0.82rem', color: '#8894a8', lineHeight: 1.7, marginBottom: '0.875rem' }}>{job.summary}</p>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem' }}>
                  {job.tags.map(tag => (
                    <span key={tag} style={{ fontSize: '0.7rem', padding: '0.15rem 0.55rem', borderRadius: 999, background: 'rgba(110,231,183,0.08)', color: '#6ee7b7', border: '1px solid rgba(110,231,183,0.18)' }}>{tag}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Education */}
        <section>
          <p style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '0.7rem', letterSpacing: '0.15em', textTransform: 'uppercase', color: '#e8b86d', marginBottom: '1.25rem' }}>Education</p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {allEducations.map(edu => (
              <div key={edu.school} style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.07)', borderRadius: 12, padding: '1.25rem' }}>
                <h3 style={{ fontFamily: 'Syne, sans-serif', fontWeight: 700, fontSize: '1rem', color: '#f0ede8', marginBottom: '0.25rem' }}>{edu.school}</h3>
                <p style={{ fontSize: '0.82rem', color: '#e8b86d', marginBottom: '0.5rem' }}>{edu.summary}</p>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem' }}>
                  {edu.tags.map(tag => (
                    <span key={tag} style={{ fontSize: '0.7rem', padding: '0.15rem 0.55rem', borderRadius: 999, background: 'rgba(232,184,109,0.07)', color: '#e8b86d', border: '1px solid rgba(232,184,109,0.18)' }}>{tag}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  )
}
