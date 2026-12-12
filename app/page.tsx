import { WorkbenchIntro } from '@/components/workbench-intro'
import { PostCover } from '@/components/post-cover'
import Link from 'next/link'
import { SiteNav } from '@/components/site-nav'
import { SiteFooter } from '@/components/site-footer'
import { ProjectVisual } from '@/components/project-visual'
import { articles, experience, projects, publications } from '@/lib/site-data'
import { siteUrl } from '@/lib/site-url'

export default function HomePage() {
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
      <main className="page-shell home-page" id="main-content" tabIndex={-1}>
        <section className="home-intro" id="about">
          <WorkbenchIntro />
          <section className="current-project" aria-labelledby="current-project-title">
            <p className="micro-label">What I’m currently working on</p>
            <h2 id="current-project-title">Palamedes</h2>
            <ProjectVisual kind="palamedes" />
            <p>I’m building a language model from scratch. With Palamedes I can train the transformer’s weights directly, or train a set of shorter vectors that generate those weights. I want to see how much a model can learn with fewer adjustable parameters.</p>
            <Link className="text-link" href="/writing/manifold-search">Read the research note <span aria-hidden="true">↗</span></Link>
          </section>
        </section>

        <section className="content-section work-section" id="work">
          <div className="section-heading">
            <div><h2>Selected work</h2><span className="section-index">01 — 04</span></div>
            <Link href="/projects" className="section-link">All projects <span aria-hidden="true">↗</span></Link>
          </div>
          <div className="project-grid">
            {projects.map(project => (
              <Link href={`/projects/${project.slug}`} className="project-card project-card-link"
                key={project.slug} aria-label={`View ${project.title} case study`}>
                <div className="card-meta"><span>{project.number}</span></div>
                <div className="project-art"><ProjectVisual kind={project.visual} /></div>
                <p className="project-subtitle">{project.subtitle}</p>
                <h3>{project.title}</h3>
                <p className="project-description">{project.description}</p>
                <div className="tag-list">{project.tags.map(tag => <span className="tag" key={tag}>{tag}</span>)}</div>
              </Link>
            ))}
          </div>
        </section>

        <section className="content-section publications-section" id="publications">
          <div className="section-heading"><div><h2>Publication</h2></div></div>
          {publications.map((paper) => <article className="publication-row" key={paper.title}>
            <div className="publication-main"><span className="note-date">CONFERENCE PAPER</span><h3>{paper.title}</h3><p>{paper.venue}</p></div>
            <div className="publication-result"><strong>{paper.result}</strong><span>{paper.distinction}</span><small>{paper.note}</small></div>
          </article>)}
        </section>

        <section className="lower-grid">
          <div className="content-section" id="experience"><div className="section-heading"><div><h2>Experience</h2></div></div>
            <div className="timeline">{experience.map((item) => <article className="timeline-item" key={item.role}><span className="timeline-dot"/><div className="timeline-top"><h3>{item.role}</h3><span>{item.period}</span></div><p className="timeline-place">{item.place}</p><p className="timeline-detail">{item.detail}</p></article>)}</div>
            <div className="education"><span className="micro-label">EDUCATION</span><h3>B.Tech, Computer Science · AI & Data Science</h3><p>Indian Institute of Information Technology Kottayam <span>2023 — 2027</span></p></div>
          </div>
          <div className="content-section writing-preview" id="writing"><div className="section-heading"><div><h2>Field notes</h2></div><Link href="/writing" className="section-link">All writing <span>↗</span></Link></div>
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

      </main>
      <SiteFooter />
    </>
  )
}
