import { PostCover } from '@/components/post-cover'
import Link from 'next/link'
import { SiteNav } from '@/components/site-nav'
import { SiteFooter } from '@/components/site-footer'
import { ProjectVisual } from '@/components/project-visual'
import { articles, experience, links, projects, publications, skills } from '@/lib/site-data'
import { siteUrl } from '@/lib/site-url'

export default function HomePage() {
  const latestNote = articles.find(entry => entry.type === 'RESEARCH NOTE')

  return (
    <>
      <SiteNav />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'Person',
        name: 'Arjun Manjunath',
        url: siteUrl,
        jobTitle: 'AI and Robotics Researcher',
        alumniOf: { '@type': 'CollegeOrUniversity', name: 'Indian Institute of Information Technology Kottayam' },
        sameAs: ['https://linkedin.com/in/arjunmnath', 'https://github.com/arjunmnath'],
      }) }} />
      <main className="page-shell" id="main-content" tabIndex={-1}>
        <section className="hero" id="about">
          <div className="hero-copy">
            <p className="eyebrow">AI × ROBOTICS&nbsp; / &nbsp;RESEARCHER</p>
            <h1>Arjun<br />Manjunath<span className="title-period">.</span></h1>
            <p className="hero-lede">I build learning systems that help machines perceive, reason, and act in the world.</p>
            <p className="hero-detail">Undergraduate researcher exploring computer vision, representation learning, and efficient machine learning systems.</p>
            <div className="hero-actions">
              {latestNote && <Link className="text-link" href={latestNote.href}>Read my latest research note →</Link>}
              <a className="quiet-link" href={links.email}>Get in touch →</a>
            </div>
          </div>
          <div className="hero-art" aria-label="Technical illustration of a robotic arm following a learned trajectory">
            <div className="art-label">FIG. 01 <span>LEARNED MOTION / 2D PROJECTION</span></div>
            <svg viewBox="0 0 560 340" role="img" aria-label="Line drawing of a robot arm reaching toward a cube"><defs><pattern id="heroGrid" width="24" height="24" patternUnits="userSpaceOnUse"><path d="M24 0H0V24" fill="none" stroke="var(--rule)" strokeWidth=".7"/></pattern></defs><rect x="38" y="20" width="488" height="274" fill="url(#heroGrid)"/><path d="M38 294H526M38 20V294" stroke="var(--muted)" strokeWidth="1"/><path d="M86 252h54v42H86zM332 263h150M384 263v-33l-35-12-36-66 71-73 44 16 19 61 31 42v65" fill="none" stroke="var(--ink)" strokeWidth="3" strokeLinejoin="round"/><path d="M384 230l-35-12 15-23 39 15M313 152l-19-5-8-17 19-9 19 10M384 79l18-14 27 9 8 15-17 18" fill="none" stroke="var(--ink)" strokeWidth="2"/><circle cx="384" cy="79" r="8" fill="var(--paper)" stroke="var(--ink)" strokeWidth="2"/><circle cx="349" cy="218" r="7" fill="var(--paper)" stroke="var(--ink)" strokeWidth="2"/><path d="M114 250C160 211 195 210 229 226S277 205 302 177" fill="none" stroke="var(--teal)" strokeWidth="2.5" strokeDasharray="6 5"/><circle cx="114" cy="250" r="4" fill="var(--teal)"/><circle cx="302" cy="177" r="4" fill="var(--teal)"/><text x="38" y="315">0.0</text><text x="500" y="315">0.8 m</text><text x="15" y="31">y</text></svg>
            <p className="art-caption">A path through state space, simplified for the notebook.</p>
          </div>
        </section>

        <section className="content-section work-section" id="work">
          <div className="section-heading"><div><h2>Selected work</h2><span className="section-index">01 — 04</span></div><Link href="/projects" className="section-link">All projects <span>↗</span></Link></div>
          <div className="project-grid">
            {projects.map((project) => <Link href={`/projects/${project.slug}`} className="project-card project-card-link" key={project.number} aria-label={`View ${project.title} case study`}>
              <div className="card-meta"><span>{project.number}</span></div>
              <div className="project-art"><ProjectVisual kind={project.visual} /></div>
              <p className="project-subtitle">{project.subtitle}</p><h3>{project.title}</h3><p className="project-description">{project.description}</p>
              <div className="tag-list">{project.tags.map((tag) => <span className="tag" key={tag}>{tag}</span>)}</div>
            </Link>)}
          </div>
        </section>

        <section className="content-section publications-section" id="publications">
          <div className="section-heading"><div><h2>Publication</h2><span className="section-index">RESEARCH OUTPUT</span></div></div>
          {publications.map((paper) => <article className="publication-row" key={paper.title}>
            <div className="publication-main"><span className="note-date">CONFERENCE PAPER</span><h3>{paper.title}</h3><p>{paper.venue}</p></div>
            <div className="publication-result"><strong>{paper.result}</strong><span>{paper.distinction}</span><small>{paper.note}</small></div>
          </article>)}
        </section>

        <section className="lower-grid">
          <div className="content-section" id="experience"><div className="section-heading"><div><h2>Experience</h2><span className="section-index">RESEARCH & COMMUNITY</span></div></div>
            <div className="timeline">{experience.map((item) => <article className="timeline-item" key={item.role}><span className="timeline-dot"/><div className="timeline-top"><h3>{item.role}</h3><span>{item.period}</span></div><p className="timeline-place">{item.place}</p><p className="timeline-detail">{item.detail}</p></article>)}</div>
            <div className="education"><span className="micro-label">EDUCATION</span><h3>B.Tech, Computer Science · AI & Data Science</h3><p>Indian Institute of Information Technology Kottayam <span>2023 — 2027</span></p></div>
          </div>
          <div className="content-section writing-preview" id="writing"><div className="section-heading"><div><h2>Field notes</h2><span className="section-index">WRITING & EXPLORATIONS</span></div><Link href="/writing" className="section-link">All writing <span>↗</span></Link></div>
            {articles.slice(0, 2).map(entry => (
              <Link key={entry.href} href={entry.href} className="note-link">
                <PostCover slug={entry.slug} />
                <div><span className="note-date">{entry.type} · {entry.readingTime}</span>
                <h3>{entry.title}</h3>
                <p>{entry.description}</p></div>
              </Link>
            ))}
          </div>
        </section>

        <section className="skills-strip"><div><p className="eyebrow">TOOLKIT</p><h2>Methods & tools</h2></div><div className="skills-list">{skills.map(([label, value]) => <p key={label}><span>{label}</span>{value}</p>)}</div></section>
      </main>
      <SiteFooter />
    </>
  )
}
