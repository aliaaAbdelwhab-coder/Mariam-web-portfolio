import { createFileRoute } from '@tanstack/react-router'
import { useState, useEffect, useRef } from 'react'

export const Route = createFileRoute('/')({
  component: Portfolio,
})

// ─── Data ───────────────────────────────────────────────────────────────────

const SKILLS = {
  languages: ['C++', 'Java', 'Python', 'JavaScript', 'PHP', 'C', 'Kotlin', 'Solidity', 'SQL', 'Bash'],
  webFrameworks: ['React', 'Node.js', 'Laravel', 'HTML/CSS', 'Firebase', 'MongoDB'],
  engineering: ['Data Structures', 'Algorithms', 'OOP', 'Problem-Solving', 'System Architecture'],
  tools: ['Git/GitHub', 'Docker', 'Linux', 'Tableau', 'Oracle ERP', 'Arduino', 'MQTT'],
}

const PROJECTS = [
  {
    title: 'Blockchain & NFT in Higher Education',
    description: 'Decentralized credential registry using Solidity ensuring record immutability. NFT issuance via Metamask/Ganache for verifiable digital certificates.',
    tags: ['Solidity', 'React', 'Node.js', 'MongoDB'],
    badge: '3rd Place — 6th Olympiad',
    badgeColor: 'gold',
    github: 'https://github.com/mariamalkhateeb',
    highlight: true,
  },
  {
    title: 'IoT Smart Parking System',
    description: 'Real-time parking slot tracking with Arduino and MQTT. Automated gate control and online availability checks for improved efficiency.',
    tags: ['Arduino', 'Node.js', 'MQTT', 'IoT'],
    badge: null,
    badgeColor: 'mint',
    github: 'https://github.com/mariamalkhateeb',
  },
  {
    title: 'SIC/XE Assembler',
    description: 'Systems-level assembler in C++ processing SIC/XE source code into machine-executable object code with symbol table management.',
    tags: ['C++', 'Systems', 'Low-Level'],
    badge: null,
    badgeColor: 'blue',
    github: 'https://github.com/mariamalkhateeb',
  },
  {
    title: 'Online Library Management System',
    description: 'Full-featured library system with automated book tracking, user borrowing, receipt generation, and optimized database queries.',
    tags: ['Java', 'SQL', 'OOP'],
    badge: null,
    badgeColor: 'mint',
    github: 'https://github.com/mariamalkhateeb',
  },
  {
    title: 'Travel Agency Website',
    description: 'Dynamic web platform for travel reviews, fare comparisons, and hotel bookings with MySQL backend.',
    tags: ['PHP', 'Laravel', 'MySQL', 'JavaScript'],
    badge: null,
    badgeColor: 'blue',
    github: 'https://github.com/mariamalkhateeb',
  },
  {
    title: 'Robotic Arm',
    description: 'Programmable robotic arm with custom gripper for industrial pick-and-place tasks. Synchronized hardware and software logic.',
    tags: ['Arduino', 'Embedded', 'Hardware'],
    badge: null,
    badgeColor: 'gold',
    github: 'https://github.com/mariamalkhateeb',
  },
]

const EXPERIENCE = [
  {
    role: 'Teaching Assistant',
    org: 'AASTMT',
    location: 'Alexandria, Egypt',
    period: '2024 — Present',
    description: 'Part-time TA for computer science courses: OOP, Problem Solving, Digital Logic, Discrete Structures, and Introduction to Computing.',
    type: 'work',
  },
  {
    role: 'Technical Solutions Developer',
    org: 'Ascon Company',
    location: 'Alexandria, Egypt',
    period: '2023 — 2024',
    description: 'Designed ERP technical solutions using Oracle, enhancing financial and managerial software efficiency across multiple organizations.',
    type: 'work',
  },
  {
    role: 'Open Source Development Trainee',
    org: 'ITI — Information Technology Institute',
    location: 'Egypt',
    period: 'Summer 2022',
    description: 'Built a full-stack website using MySQL, HTML/CSS, JavaScript, PHP, and Laravel. Achieved familiarity with modern web development practices.',
    type: 'work',
  },
  {
    role: "Bachelor's in Computer Science",
    org: 'AASTMT',
    location: 'Alexandria, Egypt',
    period: '2020 — 2024',
    description: 'Computer Science major / Multimedia minor. GPA: 3.78. Courses: OOP, Data Structures, OS, Embedded Systems, Database, Cloud Computing.',
    type: 'education',
  },
]

const AWARDS = [
  'ECPC Finalist 2023 — Egypt (Egyptian Collegiate Programming Contest)',
  '3rd Place — 6th Olympiad for Computer Science & Informatics (Blockchain/NFT project)',
  'ITIDA Funding — Blockchain & NFT Application in Higher Education',
  'Computer Science Society Prize — Best Capstone Project 2023/2024',
  '500+ algorithmic problems solved on Codeforces & LeetCode',
]

// ─── Components ─────────────────────────────────────────────────────────────

function Background() {
  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none" style={{ zIndex: 0 }}>
      <div
        className="orb"
        style={{
          width: 600,
          height: 600,
          top: '-10%',
          right: '-5%',
          background: 'radial-gradient(circle, rgba(232,184,109,0.08) 0%, transparent 70%)',
          '--duration': '22s',
        } as React.CSSProperties}
      />
      <div
        className="orb"
        style={{
          width: 500,
          height: 500,
          bottom: '20%',
          left: '-8%',
          background: 'radial-gradient(circle, rgba(110,231,183,0.06) 0%, transparent 70%)',
          '--duration': '28s',
          animationDelay: '-8s',
        } as React.CSSProperties}
      />
      <div
        className="orb"
        style={{
          width: 400,
          height: 400,
          top: '50%',
          left: '40%',
          background: 'radial-gradient(circle, rgba(147,197,253,0.05) 0%, transparent 70%)',
          '--duration': '35s',
          animationDelay: '-15s',
        } as React.CSSProperties}
      />
      {/* Grid overlay */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage: `linear-gradient(rgba(255,255,255,0.015) 1px, transparent 1px),
                            linear-gradient(90deg, rgba(255,255,255,0.015) 1px, transparent 1px)`,
          backgroundSize: '80px 80px',
          maskImage: 'radial-gradient(ellipse 80% 80% at 50% 50%, black 40%, transparent 100%)',
        }}
      />
    </div>
  )
}

function Navbar({ menuOpen, setMenuOpen }: { menuOpen: boolean; setMenuOpen: (v: boolean) => void }) {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', handler)
    return () => window.removeEventListener('scroll', handler)
  }, [])

  const links = [
    { label: 'About', href: '#about' },
    { label: 'Projects', href: '#projects' },
    { label: 'Experience', href: '#experience' },
    { label: 'Contact', href: '#contact' },
  ]

  return (
    <>
      <nav
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          zIndex: 50,
          transition: 'all 0.3s ease',
          padding: scrolled ? '0.75rem 2rem' : '1.25rem 2rem',
          background: scrolled ? 'rgba(6,9,24,0.92)' : 'transparent',
          backdropFilter: scrolled ? 'blur(20px)' : 'none',
          borderBottom: scrolled ? '1px solid rgba(255,255,255,0.06)' : 'none',
        }}
      >
        <div style={{ maxWidth: 1200, margin: '0 auto', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <a href="#home" style={{ textDecoration: 'none' }}>
            <span style={{ fontFamily: 'Syne, sans-serif', fontWeight: 700, fontSize: '1.1rem', color: '#f0ede8', letterSpacing: '-0.01em' }}>
              M.<span className="gold-text">Alkhateeb</span>
            </span>
          </a>

          {/* Desktop links */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '2rem' }} className="hidden md:flex">
            {links.map(l => (
              <a key={l.href} href={l.href} className="nav-link">{l.label}</a>
            ))}
            <a
              href="https://linkedin.com/in/mariam-alkhateeb"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary"
              style={{ padding: '0.5rem 1.25rem', fontSize: '0.8rem' }}
            >
              Hire Me
            </a>
          </div>

          {/* Mobile hamburger */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden"
            style={{ background: 'none', border: 'none', cursor: 'pointer', padding: '0.5rem', color: '#f0ede8' }}
            aria-label="Toggle menu"
          >
            <div style={{ width: 22, height: 2, background: menuOpen ? 'transparent' : '#e8b86d', marginBottom: 5, transition: 'all 0.3s', transform: menuOpen ? 'rotate(45deg) translate(5px, 5px)' : 'none' }} />
            <div style={{ width: 22, height: 2, background: '#e8b86d', marginBottom: 5, transition: 'all 0.3s', opacity: menuOpen ? 0 : 1 }} />
            <div style={{ width: 22, height: 2, background: menuOpen ? 'transparent' : '#e8b86d', transition: 'all 0.3s', transform: menuOpen ? 'rotate(-45deg) translate(5px, -5px)' : 'none' }} />
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="mobile-menu md:hidden">
          {links.map(l => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setMenuOpen(false)}
              style={{ fontFamily: 'Syne, sans-serif', fontSize: '1.75rem', fontWeight: 700, color: '#f0ede8', textDecoration: 'none', letterSpacing: '-0.02em', transition: 'color 0.2s' }}
              onMouseEnter={e => (e.currentTarget.style.color = '#e8b86d')}
              onMouseLeave={e => (e.currentTarget.style.color = '#f0ede8')}
            >
              {l.label}
            </a>
          ))}
          <a href="https://linkedin.com/in/mariam-alkhateeb" target="_blank" rel="noopener noreferrer" className="btn-primary" onClick={() => setMenuOpen(false)}>
            Hire Me
          </a>
        </div>
      )}
    </>
  )
}

function HeroSection() {
  const titles = ['Software Engineer', 'Competitive Programmer', 'Systems Architect', 'Full-Stack Developer']
  const [titleIdx, setTitleIdx] = useState(0)
  const [displayed, setDisplayed] = useState('')
  const [typing, setTyping] = useState(true)

  useEffect(() => {
    const target = titles[titleIdx]
    let timeout: ReturnType<typeof setTimeout>

    if (typing) {
      if (displayed.length < target.length) {
        timeout = setTimeout(() => setDisplayed(target.slice(0, displayed.length + 1)), 60)
      } else {
        timeout = setTimeout(() => setTyping(false), 2000)
      }
    } else {
      if (displayed.length > 0) {
        timeout = setTimeout(() => setDisplayed(displayed.slice(0, -1)), 35)
      } else {
        setTitleIdx((titleIdx + 1) % titles.length)
        setTyping(true)
      }
    }
    return () => clearTimeout(timeout)
  }, [displayed, typing, titleIdx])

  return (
    <section
      id="home"
      style={{
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        padding: '6rem 2rem 4rem',
        position: 'relative',
        zIndex: 1,
      }}
    >
      <div style={{ maxWidth: 1200, margin: '0 auto', width: '100%' }}>
        <div className="animate-fade-up opacity-0-init" style={{ animationFillMode: 'forwards' }}>
          <p className="section-label animate-slide-right opacity-0-init delay-100" style={{ animationFillMode: 'forwards' }}>
            &gt; Hello, World.
          </p>
        </div>

        <h1
          className="animate-fade-up opacity-0-init delay-200"
          style={{
            fontFamily: 'Syne, sans-serif',
            fontSize: 'clamp(3rem, 8vw, 6.5rem)',
            fontWeight: 800,
            lineHeight: 1.05,
            letterSpacing: '-0.03em',
            color: '#f0ede8',
            margin: '0.5rem 0 0',
            animationFillMode: 'forwards',
          }}
        >
          Mariam<br />
          <span className="gold-shimmer">Alkhateeb</span>
        </h1>

        <div
          className="animate-fade-up opacity-0-init delay-300"
          style={{
            fontFamily: 'Syne, sans-serif',
            fontSize: 'clamp(1.2rem, 3vw, 1.75rem)',
            fontWeight: 500,
            color: '#8894a8',
            margin: '1.25rem 0 1.5rem',
            letterSpacing: '-0.01em',
            minHeight: '2.5rem',
            animationFillMode: 'forwards',
          }}
        >
          <span style={{ color: '#6ee7b7' }}>{displayed}</span>
          <span className="cursor-blink" />
        </div>

        <p
          className="animate-fade-up opacity-0-init delay-400"
          style={{
            maxWidth: 560,
            fontSize: '1rem',
            lineHeight: 1.75,
            color: '#8894a8',
            marginBottom: '2.5rem',
            animationFillMode: 'forwards',
          }}
        >
          Results-oriented Computer Engineer and ECPC Finalist specializing in system
          architecture and algorithmic optimization. I build scalable, end-to-end solutions
          that bridge complex logic with high-efficiency performance.
        </p>

        <div className="animate-fade-up opacity-0-init delay-500" style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', animationFillMode: 'forwards' }}>
          <a href="#projects" className="btn-primary">View Projects</a>
          <a href="#contact" className="btn-outline">Get In Touch</a>
        </div>

        {/* Stats row */}
        <div
          className="animate-fade-up opacity-0-init delay-700"
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: '2.5rem',
            marginTop: '4rem',
            paddingTop: '2rem',
            borderTop: '1px solid rgba(255,255,255,0.06)',
            animationFillMode: 'forwards',
          }}
        >
          {[
            { value: '500+', label: 'Problems Solved' },
            { value: '3.78', label: 'GPA — AASTMT' },
            { value: '6+', label: 'Projects Built' },
            { value: 'ECPC', label: '2023 Finalist' },
          ].map(s => (
            <div key={s.label}>
              <div style={{ fontFamily: 'Syne, sans-serif', fontSize: '1.75rem', fontWeight: 700, color: '#e8b86d', letterSpacing: '-0.02em' }}>{s.value}</div>
              <div style={{ fontSize: '0.78rem', color: '#8894a8', letterSpacing: '0.08em', textTransform: 'uppercase', marginTop: '0.25rem' }}>{s.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <div
        style={{
          position: 'absolute',
          bottom: '2rem',
          left: '50%',
          transform: 'translateX(-50%)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '0.5rem',
          color: '#8894a8',
          fontSize: '0.7rem',
          letterSpacing: '0.15em',
          textTransform: 'uppercase',
        }}
      >
        <span>Scroll</span>
        <div style={{ width: 1, height: 40, background: 'linear-gradient(to bottom, rgba(232,184,109,0.6), transparent)', animation: 'fade-up 1.5s ease infinite' }} />
      </div>
    </section>
  )
}

function AboutSection() {
  return (
    <section id="about" style={{ padding: '6rem 2rem', position: 'relative', zIndex: 1 }}>
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '4rem', alignItems: 'start' }}>

          {/* Left: text */}
          <div>
            <p className="section-label">About Me</p>
            <h2 className="section-title" style={{ marginBottom: '1.5rem' }}>
              Engineer. Problem Solver.<br />
              <span className="gold-text">Innovator.</span>
            </h2>
            <p style={{ color: '#8894a8', lineHeight: 1.8, marginBottom: '1.25rem', fontSize: '0.95rem' }}>
              I'm a Computer Engineer from Alexandria, Egypt — an ECPC Finalist and graduate of AASTMT
              with a 3.78 GPA. My work spans from low-level systems programming to blockchain applications
              and IoT solutions.
            </p>
            <p style={{ color: '#8894a8', lineHeight: 1.8, marginBottom: '2rem', fontSize: '0.95rem' }}>
              I thrive at the intersection of algorithmic rigor and practical engineering, having built
              everything from ERP systems to decentralized credential platforms that received ITIDA funding.
            </p>

            {/* Awards */}
            <div style={{ borderLeft: '2px solid rgba(232,184,109,0.3)', paddingLeft: '1.25rem' }}>
              <p style={{ fontFamily: 'Syne, sans-serif', fontWeight: 600, fontSize: '0.85rem', color: '#f0ede8', marginBottom: '0.75rem', letterSpacing: '0.02em' }}>Recognition & Awards</p>
              {AWARDS.map(a => (
                <p key={a} style={{ fontSize: '0.8rem', color: '#8894a8', marginBottom: '0.5rem', lineHeight: 1.6 }}>
                  <span style={{ color: '#e8b86d', marginRight: '0.5rem' }}>◆</span>{a}
                </p>
              ))}
            </div>
          </div>

          {/* Right: skills */}
          <div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.75rem' }}>
              {[
                { label: 'Languages', skills: SKILLS.languages, color: 'gold' as const },
                { label: 'Web & Frameworks', skills: SKILLS.webFrameworks, color: 'mint' as const },
                { label: 'Software Engineering', skills: SKILLS.engineering, color: 'blue' as const },
                { label: 'Tools & Environments', skills: SKILLS.tools, color: 'mint' as const },
              ].map(group => (
                <div key={group.label} className="glass-card" style={{ padding: '1.25rem', borderRadius: 12 }}>
                  <p style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '0.7rem', letterSpacing: '0.12em', textTransform: 'uppercase', color: '#e8b86d', marginBottom: '0.875rem' }}>
                    {group.label}
                  </p>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                    {group.skills.map(s => (
                      <span key={s} className={`skill-pill skill-pill-${group.color}`}>{s}</span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function ProjectsSection() {
  return (
    <section id="projects" style={{ padding: '6rem 2rem', position: 'relative', zIndex: 1 }}>
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        <div style={{ marginBottom: '3rem' }}>
          <p className="section-label">Selected Work</p>
          <h2 className="section-title">
            Projects that <span className="gold-text">Matter</span>
          </h2>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))', gap: '1.25rem' }}>
          {PROJECTS.map((project, i) => (
            <ProjectCard key={project.title} project={project} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}

function ProjectCard({ project, index }: { project: typeof PROJECTS[0]; index: number }) {
  const accentMap: Record<string, string> = {
    gold: '#e8b86d',
    mint: '#6ee7b7',
    blue: '#93c5fd',
  }
  const accent = accentMap[project.badgeColor] ?? '#e8b86d'
  const pillClass = `skill-pill skill-pill-${project.badgeColor}`

  return (
    <div
      className="glass-card"
      style={{
        borderRadius: 16,
        padding: '1.75rem',
        position: 'relative',
        overflow: 'hidden',
        borderTop: project.highlight ? `2px solid ${accent}` : undefined,
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      {/* Top accent bar for highlighted project */}
      {project.highlight && (
        <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 2, background: `linear-gradient(90deg, ${accent}, transparent)` }} />
      )}

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.75rem' }}>
        <div style={{ fontSize: '1.75rem', color: 'rgba(255,255,255,0.1)' }}>
          {['⬡', '◈', '⬢', '◇', '⬟', '◈'][index % 6]}
        </div>
        {project.badge && (
          <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '0.65rem', letterSpacing: '0.08em', background: 'rgba(232,184,109,0.12)', color: '#e8b86d', border: '1px solid rgba(232,184,109,0.25)', borderRadius: 999, padding: '0.2rem 0.65rem' }}>
            {project.badge}
          </span>
        )}
      </div>

      <h3 style={{ fontFamily: 'Syne, sans-serif', fontSize: '1.1rem', fontWeight: 700, color: '#f0ede8', marginBottom: '0.625rem', lineHeight: 1.3 }}>
        {project.title}
      </h3>
      <p style={{ fontSize: '0.85rem', color: '#8894a8', lineHeight: 1.7, flex: 1, marginBottom: '1.25rem' }}>
        {project.description}
      </p>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem', marginBottom: '1.25rem' }}>
        {project.tags.map(t => (
          <span key={t} className={pillClass} style={{ fontSize: '0.72rem' }}>{t}</span>
        ))}
      </div>

      <div style={{ display: 'flex', gap: '0.75rem', paddingTop: '1rem', borderTop: '1px solid rgba(255,255,255,0.06)' }}>
        <a
          href={project.github}
          target="_blank"
          rel="noopener noreferrer"
          style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.8rem', color: '#8894a8', textDecoration: 'none', transition: 'color 0.2s' }}
          onMouseEnter={e => (e.currentTarget.style.color = accent)}
          onMouseLeave={e => (e.currentTarget.style.color = '#8894a8')}
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.865 8.164 6.839 9.489.5.09.682-.218.682-.484 0-.236-.009-.866-.013-1.7-2.782.603-3.369-1.342-3.369-1.342-.454-1.155-1.11-1.462-1.11-1.462-.907-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.268 2.75 1.026A9.578 9.578 0 0112 6.836c.85.004 1.705.115 2.504.337 1.909-1.294 2.747-1.026 2.747-1.026.546 1.377.202 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.578.688.48C19.138 20.161 22 16.416 22 12c0-5.523-4.477-10-10-10z"/>
          </svg>
          GitHub
        </a>
      </div>
    </div>
  )
}

function ExperienceSection() {
  return (
    <section id="experience" style={{ padding: '6rem 2rem', position: 'relative', zIndex: 1 }}>
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '5rem' }}>

          {/* Work */}
          <div>
            <p className="section-label">Career</p>
            <h2 className="section-title" style={{ marginBottom: '2.5rem' }}>
              Work <span className="gold-text">Experience</span>
            </h2>
            <div style={{ position: 'relative', paddingLeft: '1.75rem' }}>
              <div className="timeline-line" />
              {EXPERIENCE.filter(e => e.type === 'work').map((item, i) => (
                <div key={item.role} style={{ position: 'relative', marginBottom: i < 2 ? '2.5rem' : 0 }}>
                  <div className="timeline-dot" />
                  <div className="glass-card" style={{ borderRadius: 12, padding: '1.25rem' }}>
                    <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'flex-start', gap: '0.5rem', marginBottom: '0.5rem' }}>
                      <h3 style={{ fontFamily: 'Syne, sans-serif', fontWeight: 700, fontSize: '0.95rem', color: '#f0ede8' }}>{item.role}</h3>
                      <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '0.7rem', color: '#e8b86d', whiteSpace: 'nowrap' }}>{item.period}</span>
                    </div>
                    <p style={{ fontSize: '0.8rem', color: '#6ee7b7', marginBottom: '0.625rem', fontWeight: 500 }}>
                      {item.org} · {item.location}
                    </p>
                    <p style={{ fontSize: '0.82rem', color: '#8894a8', lineHeight: 1.7 }}>{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Education */}
          <div>
            <p className="section-label">Academic</p>
            <h2 className="section-title" style={{ marginBottom: '2.5rem' }}>
              Education &<br /><span className="gold-text">Achievements</span>
            </h2>
            <div style={{ position: 'relative', paddingLeft: '1.75rem' }}>
              <div className="timeline-line" />
              {EXPERIENCE.filter(e => e.type === 'education').map(item => (
                <div key={item.role} style={{ position: 'relative', marginBottom: '2.5rem' }}>
                  <div className="timeline-dot" style={{ background: '#6ee7b7', boxShadow: '0 0 12px rgba(110,231,183,0.6)' }} />
                  <div className="glass-card" style={{ borderRadius: 12, padding: '1.25rem' }}>
                    <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'flex-start', gap: '0.5rem', marginBottom: '0.5rem' }}>
                      <h3 style={{ fontFamily: 'Syne, sans-serif', fontWeight: 700, fontSize: '0.95rem', color: '#f0ede8' }}>{item.role}</h3>
                      <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '0.7rem', color: '#6ee7b7', whiteSpace: 'nowrap' }}>{item.period}</span>
                    </div>
                    <p style={{ fontSize: '0.8rem', color: '#e8b86d', marginBottom: '0.625rem', fontWeight: 500 }}>
                      {item.org} · {item.location}
                    </p>
                    <p style={{ fontSize: '0.82rem', color: '#8894a8', lineHeight: 1.7 }}>{item.description}</p>
                  </div>
                </div>
              ))}

              {/* Competitive Programming */}
              <div style={{ position: 'relative' }}>
                <div className="timeline-dot" style={{ background: '#93c5fd', boxShadow: '0 0 12px rgba(147,197,253,0.6)' }} />
                <div className="glass-card" style={{ borderRadius: 12, padding: '1.25rem' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.5rem' }}>
                    <h3 style={{ fontFamily: 'Syne, sans-serif', fontWeight: 700, fontSize: '0.95rem', color: '#f0ede8' }}>Competitive Programmer</h3>
                    <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '0.7rem', color: '#93c5fd' }}>2022–2023</span>
                  </div>
                  <p style={{ fontSize: '0.8rem', color: '#93c5fd', marginBottom: '0.625rem', fontWeight: 500 }}>Codeforces · LeetCode · ECPC</p>
                  <p style={{ fontSize: '0.82rem', color: '#8894a8', lineHeight: 1.7 }}>ECPC Finalist 2023 · Qualification 2022 · 500+ complex algorithmic problems solved</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function ContactSection() {
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle')
  const formRef = useRef<HTMLFormElement>(null)

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setStatus('sending')
    const form = e.currentTarget
    const formData = new FormData(form)
    try {
      const resp = await fetch('/contact.html', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams(formData as unknown as Record<string, string>).toString(),
      })
      if (resp.ok || resp.status === 200 || resp.redirected) {
        setStatus('sent')
        formRef.current?.reset()
      } else {
        setStatus('error')
      }
    } catch {
      setStatus('error')
    }
  }

  return (
    <section id="contact" style={{ padding: '6rem 2rem 4rem', position: 'relative', zIndex: 1 }}>
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '4rem', alignItems: 'start' }}>

          {/* Left: info */}
          <div>
            <p className="section-label">Let's Talk</p>
            <h2 className="section-title" style={{ marginBottom: '1.25rem' }}>
              Open to<br /><span className="gold-text">Opportunities</span>
            </h2>
            <p style={{ color: '#8894a8', lineHeight: 1.8, marginBottom: '2.5rem', fontSize: '0.95rem' }}>
              I'm actively looking for software engineering roles and interesting projects.
              Whether you have a position, a collaboration idea, or just want to connect —
              I'd love to hear from you.
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {[
                {
                  icon: (
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/>
                    </svg>
                  ),
                  label: 'Email',
                  value: 'mariam.alkhateeb4business@gmail.com',
                  href: 'mailto:mariam.alkhateeb4business@gmail.com',
                },
                {
                  icon: (
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                    </svg>
                  ),
                  label: 'LinkedIn',
                  value: 'linkedin.com/in/mariam-alkhateeb',
                  href: 'https://linkedin.com/in/mariam-alkhateeb',
                },
                {
                  icon: (
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.865 8.164 6.839 9.489.5.09.682-.218.682-.484 0-.236-.009-.866-.013-1.7-2.782.603-3.369-1.342-3.369-1.342-.454-1.155-1.11-1.462-1.11-1.462-.907-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.268 2.75 1.026A9.578 9.578 0 0112 6.836c.85.004 1.705.115 2.504.337 1.909-1.294 2.747-1.026 2.747-1.026.546 1.377.202 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.578.688.48C19.138 20.161 22 16.416 22 12c0-5.523-4.477-10-10-10z"/>
                    </svg>
                  ),
                  label: 'GitHub',
                  value: 'github.com/mariamalkhateeb',
                  href: 'https://github.com/mariamalkhateeb',
                },
                {
                  icon: (
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 12.5a19.79 19.79 0 01-3.07-8.67A2 2 0 012 1.84h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z"/>
                    </svg>
                  ),
                  label: 'Phone',
                  value: '+20 106 384 7878',
                  href: 'tel:+201063847878',
                },
              ].map(item => (
                <a
                  key={item.label}
                  href={item.href}
                  target={item.href.startsWith('http') ? '_blank' : undefined}
                  rel={item.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                  style={{ display: 'flex', alignItems: 'center', gap: '1rem', textDecoration: 'none', padding: '0.875rem 1rem', borderRadius: 10, background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.06)', transition: 'all 0.2s ease' }}
                  onMouseEnter={e => { e.currentTarget.style.borderColor = 'rgba(232,184,109,0.3)'; e.currentTarget.style.background = 'rgba(232,184,109,0.05)' }}
                  onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.06)'; e.currentTarget.style.background = 'rgba(255,255,255,0.03)' }}
                >
                  <span style={{ color: '#e8b86d', flexShrink: 0 }}>{item.icon}</span>
                  <div>
                    <p style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '0.65rem', letterSpacing: '0.1em', textTransform: 'uppercase', color: '#8894a8', marginBottom: '0.15rem' }}>{item.label}</p>
                    <p style={{ fontSize: '0.82rem', color: '#f0ede8' }}>{item.value}</p>
                  </div>
                </a>
              ))}
            </div>
          </div>

          {/* Right: form */}
          <div className="glass-card" style={{ borderRadius: 16, padding: '2rem' }}>
            {status === 'sent' ? (
              <div style={{ textAlign: 'center', padding: '3rem 1rem' }}>
                <div style={{ width: 56, height: 56, borderRadius: '50%', background: 'rgba(110,231,183,0.12)', border: '1px solid rgba(110,231,183,0.3)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1.25rem' }}>
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#6ee7b7" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="20 6 9 17 4 12"/>
                  </svg>
                </div>
                <h3 style={{ fontFamily: 'Syne, sans-serif', fontSize: '1.25rem', fontWeight: 700, color: '#f0ede8', marginBottom: '0.5rem' }}>Message Sent!</h3>
                <p style={{ color: '#8894a8', fontSize: '0.9rem', marginBottom: '1.5rem' }}>I'll get back to you as soon as possible.</p>
                <button onClick={() => setStatus('idle')} className="btn-outline" style={{ fontSize: '0.82rem', padding: '0.6rem 1.25rem' }}>Send Another</button>
              </div>
            ) : (
              <form
                ref={formRef}
                name="contact"
                method="POST"
                data-netlify="true"
                netlify-honeypot="bot-field"
                onSubmit={handleSubmit}
                style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}
              >
                <input type="hidden" name="form-name" value="contact" />
                <input type="hidden" name="bot-field" style={{ display: 'none' }} />

                <div>
                  <label style={{ display: 'block', fontFamily: 'JetBrains Mono, monospace', fontSize: '0.7rem', letterSpacing: '0.1em', textTransform: 'uppercase', color: '#8894a8', marginBottom: '0.5rem' }}>Name</label>
                  <input type="text" name="name" required placeholder="Your name" className="form-field" />
                </div>
                <div>
                  <label style={{ display: 'block', fontFamily: 'JetBrains Mono, monospace', fontSize: '0.7rem', letterSpacing: '0.1em', textTransform: 'uppercase', color: '#8894a8', marginBottom: '0.5rem' }}>Email</label>
                  <input type="email" name="email" required placeholder="your@email.com" className="form-field" />
                </div>
                <div>
                  <label style={{ display: 'block', fontFamily: 'JetBrains Mono, monospace', fontSize: '0.7rem', letterSpacing: '0.1em', textTransform: 'uppercase', color: '#8894a8', marginBottom: '0.5rem' }}>Message</label>
                  <textarea name="message" required rows={5} placeholder="Tell me about your project or opportunity..." className="form-field" style={{ resize: 'none' }} />
                </div>
                {status === 'error' && (
                  <p style={{ fontSize: '0.82rem', color: '#f87171' }}>Something went wrong. Please try again.</p>
                )}
                <button type="submit" className="btn-primary" disabled={status === 'sending'} style={{ justifyContent: 'center', opacity: status === 'sending' ? 0.7 : 1 }}>
                  {status === 'sending' ? 'Sending...' : (
                    <>
                      Send Message
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                        <line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/>
                      </svg>
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer style={{ borderTop: '1px solid rgba(255,255,255,0.06)', padding: '2rem', position: 'relative', zIndex: 1 }}>
      <div style={{ maxWidth: 1200, margin: '0 auto', display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '1rem' }}>
        <p style={{ fontFamily: 'Syne, sans-serif', fontWeight: 700, fontSize: '0.95rem', color: '#f0ede8' }}>
          M.<span className="gold-text">Alkhateeb</span>
        </p>
        <p style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '0.7rem', color: '#8894a8', letterSpacing: '0.06em' }}>
          © 2024 Mariam Alkhateeb · Alexandria, Egypt
        </p>
        <div style={{ display: 'flex', gap: '1rem' }}>
          {[
            { href: 'https://github.com/mariamalkhateeb', label: 'GitHub' },
            { href: 'https://linkedin.com/in/mariam-alkhateeb', label: 'LinkedIn' },
            { href: 'mailto:mariam.alkhateeb4business@gmail.com', label: 'Email' },
          ].map(l => (
            <a key={l.href} href={l.href} target={l.href.startsWith('http') ? '_blank' : undefined} rel="noopener noreferrer" style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: '0.7rem', color: '#8894a8', textDecoration: 'none', letterSpacing: '0.06em', transition: 'color 0.2s' }}
              onMouseEnter={e => (e.currentTarget.style.color = '#e8b86d')}
              onMouseLeave={e => (e.currentTarget.style.color = '#8894a8')}
            >
              {l.label}
            </a>
          ))}
        </div>
      </div>
    </footer>
  )
}

// ─── Main Component ──────────────────────────────────────────────────────────

function Portfolio() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <div style={{ background: '#060918', minHeight: '100vh', position: 'relative' }}>
      <Background />
      <Navbar menuOpen={menuOpen} setMenuOpen={setMenuOpen} />
      <main>
        <HeroSection />
        <AboutSection />
        <ProjectsSection />
        <ExperienceSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  )
}
