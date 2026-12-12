import { SiteNav } from '@/components/site-nav'
import { WritingSearch } from '@/components/writing-search'
import { articles } from '@/lib/site-data'

export const metadata = { title: 'Field notes — Arjun Manjunath', description: 'Research notes and interactive explainers on AI, machine learning, and robotics.' }

export default function WritingPage() {
  return <><SiteNav active="Writing"/><main className="page-shell interior-page" id="main-content"><p className="eyebrow">WRITING / NOTES</p><h1 className="page-title">Field notes<span className="title-period">.</span></h1><p className="page-intro">Explanations, experiments, and occasional notes from the workbench.</p><WritingSearch entries={articles}/></main></>
}
