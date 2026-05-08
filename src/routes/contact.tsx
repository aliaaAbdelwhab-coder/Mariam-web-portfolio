import { createFileRoute, Link } from '@tanstack/react-router'
import { useState } from 'react'
import { ArrowLeft, Send } from 'lucide-react'

export const Route = createFileRoute('/contact')({
  component: Contact,
})

function Contact() {
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle')

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setStatus('sending')
    const form = e.currentTarget
    const formData = new FormData(form)
    try {
      await fetch('/contact.html', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams(formData as unknown as Record<string, string>).toString(),
      })
      setStatus('sent')
    } catch {
      setStatus('error')
    }
  }

  return (
    <div style={{ minHeight: '100vh', background: '#060918', padding: '2rem' }}>
      <div style={{ maxWidth: 560, margin: '0 auto', paddingTop: '5rem' }}>
        <Link
          to="/"
          style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', color: '#8894a8', textDecoration: 'none', fontSize: '0.85rem', marginBottom: '2rem', transition: 'color 0.2s' }}
          onMouseEnter={(e: React.MouseEvent<HTMLAnchorElement>) => { e.currentTarget.style.color = '#e8b86d' }}
          onMouseLeave={(e: React.MouseEvent<HTMLAnchorElement>) => { e.currentTarget.style.color = '#8894a8' }}
        >
          <ArrowLeft size={14} /> Back to portfolio
        </Link>

        <p style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '0.75rem', letterSpacing: '0.15em', textTransform: 'uppercase', color: '#e8b86d', marginBottom: '0.75rem' }}>Contact</p>
        <h1 style={{ fontFamily: 'Syne, sans-serif', fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: 700, color: '#f0ede8', marginBottom: '2rem' }}>Get In Touch</h1>

        {status === 'sent' ? (
          <div style={{ textAlign: 'center', padding: '3rem', background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.07)', borderRadius: 16 }}>
            <div style={{ width: 56, height: 56, borderRadius: '50%', background: 'rgba(110,231,183,0.12)', border: '1px solid rgba(110,231,183,0.3)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1.25rem' }}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#6ee7b7" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
            </div>
            <h3 style={{ fontFamily: 'Syne, sans-serif', fontSize: '1.25rem', fontWeight: 700, color: '#f0ede8', marginBottom: '0.5rem' }}>Message Sent!</h3>
            <p style={{ color: '#8894a8', marginBottom: '1.5rem', fontSize: '0.9rem' }}>I'll get back to you as soon as possible.</p>
            <button onClick={() => setStatus('idle')} style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', padding: '0.6rem 1.25rem', background: 'transparent', color: '#e8b86d', fontFamily: 'Syne, sans-serif', fontWeight: 600, fontSize: '0.82rem', borderRadius: 6, border: '1px solid rgba(232,184,109,0.4)', cursor: 'pointer' }}>
              Send Another
            </button>
          </div>
        ) : (
          <form name="contact" method="POST" data-netlify="true" netlify-honeypot="bot-field" onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem', background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.07)', borderRadius: 16, padding: '2rem' }}>
            <input type="hidden" name="form-name" value="contact" />
            <input type="hidden" name="bot-field" style={{ display: 'none' }} />

            {[
              { id: 'name', label: 'Name', type: 'text', placeholder: 'Your name' },
              { id: 'email', label: 'Email', type: 'email', placeholder: 'your@email.com' },
            ].map(f => (
              <div key={f.id}>
                <label style={{ display: 'block', fontFamily: 'JetBrains Mono, monospace', fontSize: '0.7rem', letterSpacing: '0.1em', textTransform: 'uppercase', color: '#8894a8', marginBottom: '0.5rem' }}>{f.label}</label>
                <input type={f.type} id={f.id} name={f.id} required placeholder={f.placeholder}
                  style={{ width: '100%', background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 8, padding: '0.75rem 1rem', color: '#f0ede8', fontFamily: 'Plus Jakarta Sans, sans-serif', fontSize: '0.9rem', outline: 'none', boxSizing: 'border-box' }}
                  onFocus={e => { e.target.style.borderColor = 'rgba(232,184,109,0.4)'; e.target.style.boxShadow = '0 0 0 3px rgba(232,184,109,0.08)' }}
                  onBlur={e => { e.target.style.borderColor = 'rgba(255,255,255,0.08)'; e.target.style.boxShadow = 'none' }}
                />
              </div>
            ))}

            <div>
              <label style={{ display: 'block', fontFamily: 'JetBrains Mono, monospace', fontSize: '0.7rem', letterSpacing: '0.1em', textTransform: 'uppercase', color: '#8894a8', marginBottom: '0.5rem' }}>Message</label>
              <textarea id="message" name="message" required rows={5} placeholder="Your message..."
                style={{ width: '100%', background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 8, padding: '0.75rem 1rem', color: '#f0ede8', fontFamily: 'Plus Jakarta Sans, sans-serif', fontSize: '0.9rem', outline: 'none', resize: 'none', boxSizing: 'border-box' }}
                onFocus={e => { e.target.style.borderColor = 'rgba(232,184,109,0.4)'; e.target.style.boxShadow = '0 0 0 3px rgba(232,184,109,0.08)' }}
                onBlur={e => { e.target.style.borderColor = 'rgba(255,255,255,0.08)'; e.target.style.boxShadow = 'none' }}
              />
            </div>

            {status === 'error' && <p style={{ fontSize: '0.82rem', color: '#f87171' }}>Something went wrong. Please try again.</p>}

            <button type="submit" disabled={status === 'sending'} style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem', padding: '0.75rem 1.75rem', background: '#e8b86d', color: '#060918', fontFamily: 'Syne, sans-serif', fontWeight: 600, fontSize: '0.875rem', borderRadius: 6, border: 'none', cursor: status === 'sending' ? 'not-allowed' : 'pointer', opacity: status === 'sending' ? 0.7 : 1 }}>
              <Send size={14} />
              {status === 'sending' ? 'Sending...' : 'Send Message'}
            </button>
          </form>
        )}
      </div>
    </div>
  )
}
