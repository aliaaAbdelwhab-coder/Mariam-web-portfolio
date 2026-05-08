import { createFileRoute, Link } from '@tanstack/react-router'
import { allProjects } from 'content-collections'
import { ExternalLink, Github, ArrowLeft } from 'lucide-react'

export const Route = createFileRoute('/projects')({
  component: Projects,
})

function Projects() {
  return (
    <div style={{ minHeight: '100vh', background: '#060918', padding: '2rem' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto', paddingTop: '5rem' }}>
        <Link
          to="/"
          style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', color: '#8894a8', textDecoration: 'none', fontSize: '0.85rem', marginBottom: '2rem', transition: 'color 0.2s' }}
          onMouseEnter={(e: React.MouseEvent<HTMLAnchorElement>) => { e.currentTarget.style.color = '#e8b86d' }}
          onMouseLeave={(e: React.MouseEvent<HTMLAnchorElement>) => { e.currentTarget.style.color = '#8894a8' }}
        >
          <ArrowLeft size={14} /> Back to portfolio
        </Link>

        <p style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '0.75rem', letterSpacing: '0.15em', textTransform: 'uppercase', color: '#e8b86d', marginBottom: '0.75rem' }}>Projects</p>
        <h1 style={{ fontFamily: 'Syne, sans-serif', fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: 700, color: '#f0ede8', marginBottom: '0.5rem' }}>All Projects</h1>
        <p style={{ color: '#8894a8', marginBottom: '3rem', fontSize: '0.95rem' }}>A complete collection of projects I've built and contributed to.</p>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '1.25rem' }}>
          {allProjects.map((project) => (
            <div
              key={project._meta.path}
              style={{ background: 'rgba(255,255,255,0.035)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 16, padding: '1.75rem', display: 'flex', flexDirection: 'column', transition: 'all 0.3s ease' }}
              onMouseEnter={e => { const el = e.currentTarget; el.style.borderColor = 'rgba(232,184,109,0.25)'; el.style.transform = 'translateY(-4px)' }}
              onMouseLeave={e => { const el = e.currentTarget; el.style.borderColor = 'rgba(255,255,255,0.08)'; el.style.transform = 'translateY(0)' }}
            >
              <h2 style={{ fontFamily: 'Syne, sans-serif', fontSize: '1.1rem', fontWeight: 700, color: '#f0ede8', marginBottom: '0.75rem' }}>{project.title}</h2>
              <p style={{ fontSize: '0.85rem', color: '#8894a8', lineHeight: 1.7, flex: 1, marginBottom: '1rem' }}>{project.description}</p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem', marginBottom: '1.25rem' }}>
                {project.tags.map((tag) => (
                  <span key={tag} style={{ fontSize: '0.72rem', padding: '0.2rem 0.65rem', borderRadius: 999, background: 'rgba(232,184,109,0.08)', color: '#e8b86d', border: '1px solid rgba(232,184,109,0.2)' }}>{tag}</span>
                ))}
              </div>
              <div style={{ display: 'flex', gap: '1rem', paddingTop: '1rem', borderTop: '1px solid rgba(255,255,255,0.06)' }}>
                {project.github && (
                  <a href={project.github} target="_blank" rel="noopener noreferrer" style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.8rem', color: '#8894a8', textDecoration: 'none', transition: 'color 0.2s' }}
                    onMouseEnter={e => (e.currentTarget.style.color = '#e8b86d')}
                    onMouseLeave={e => (e.currentTarget.style.color = '#8894a8')}
                  >
                    <Github size={13} /> GitHub
                  </a>
                )}
                {project.liveUrl && (
                  <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.8rem', color: '#6ee7b7', textDecoration: 'none', transition: 'color 0.2s' }}>
                    <ExternalLink size={13} /> Live Demo
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
