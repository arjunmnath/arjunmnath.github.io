import Link from 'next/link'
import { SiteNav } from '@/components/site-nav'
import { SiteFooter } from '@/components/site-footer'
import { ProjectVisual } from '@/components/project-visual'
import { projects } from '@/lib/site-data'

export const metadata = { title: 'Projects — Arjun Manjunath', description: 'Selected AI, computer vision, and machine learning systems projects by Arjun Manjunath.' }

export default function ProjectsPage() {
  return <><SiteNav active="Work"/><main className="page-shell interior-page" id="main-content"><p className="eyebrow">RESEARCH & BUILDS</p><h1 className="page-title">Projects<span className="title-period">.</span></h1><p className="page-intro">Selected work across computer vision, efficient learning, and machine learning systems.</p><div className="project-grid project-grid-list">{projects.map((project) => <Link href={`/projects/${project.slug}`} className="project-card project-card-link" key={project.number}><div className="card-meta"><span>{project.number}</span></div><div className="project-art"><ProjectVisual kind={project.visual}/></div><p className="project-subtitle">{project.subtitle}</p><h2>{project.title}</h2><p className="project-description">{project.description}</p><div className="tag-list">{project.tags.map((tag) => <span className="tag" key={tag}>{tag}</span>)}</div></Link>)}</div></main><SiteFooter/></>
}
