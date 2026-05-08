import { createFileRoute, Link } from '@tanstack/react-router'
import { allBlogs } from 'content-collections'
import { marked } from 'marked'
import { ArrowLeft } from 'lucide-react'

export const Route = createFileRoute('/blog/$slug')({
  component: BlogPost,
})

function BlogPost() {
  const { slug } = Route.useParams()
  const post = allBlogs.find((p) => p._meta.path === slug)

  if (!post) {
    return (
      <div style={{ minHeight: '100vh', background: '#060918', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <div style={{ textAlign: 'center' }}>
          <h1 style={{ fontFamily: 'Syne, sans-serif', fontSize: '1.5rem', color: '#f0ede8', marginBottom: '1rem' }}>Post not found</h1>
          <Link to="/" style={{ color: '#e8b86d', textDecoration: 'none' }}>← Back to portfolio</Link>
        </div>
      </div>
    )
  }

  const html = marked(post.content)

  return (
    <div style={{ minHeight: '100vh', background: '#060918', padding: '2rem' }}>
      <div style={{ maxWidth: 720, margin: '0 auto', paddingTop: '5rem' }}>
        <Link
          to="/"
          style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', color: '#8894a8', textDecoration: 'none', fontSize: '0.85rem', marginBottom: '2rem', transition: 'color 0.2s' }}
          onMouseEnter={(e: React.MouseEvent<HTMLAnchorElement>) => { e.currentTarget.style.color = '#e8b86d' }}
          onMouseLeave={(e: React.MouseEvent<HTMLAnchorElement>) => { e.currentTarget.style.color = '#8894a8' }}
        >
          <ArrowLeft size={14} /> Back to portfolio
        </Link>

        <article>
          <header style={{ marginBottom: '2.5rem', paddingBottom: '1.5rem', borderBottom: '1px solid rgba(255,255,255,0.07)' }}>
            <h1 style={{ fontFamily: 'Syne, sans-serif', fontSize: 'clamp(1.75rem, 4vw, 2.75rem)', fontWeight: 700, color: '#f0ede8', lineHeight: 1.2, marginBottom: '1rem' }}>
              {post.title}
            </h1>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', color: '#8894a8', fontSize: '0.82rem', marginBottom: '1rem' }}>
              <time>{new Date(post.date).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</time>
              <span>·</span>
              <span>{post.author}</span>
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
              {post.tags.map((tag) => (
                <span key={tag} style={{ fontSize: '0.72rem', padding: '0.2rem 0.65rem', borderRadius: 999, background: 'rgba(232,184,109,0.08)', color: '#e8b86d', border: '1px solid rgba(232,184,109,0.2)' }}>
                  {tag}
                </span>
              ))}
            </div>
          </header>

          <div
            style={{ color: '#8894a8', lineHeight: 1.8, fontSize: '0.95rem' }}
            dangerouslySetInnerHTML={{ __html: html }}
          />
        </article>
      </div>
    </div>
  )
}
