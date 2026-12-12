import Link from 'next/link'
import { notFound } from 'next/navigation'
import { SiteNav } from '@/components/site-nav'
import { SiteFooter } from '@/components/site-footer'
import { ProjectVisual } from '@/components/project-visual'
import { projects } from '@/lib/site-data'

const details: Record<string, { context: string; work: string[]; outcome: string; stack: string }> = {
  trafficviz: { context: 'Multi-camera footage makes it difficult to follow a person or vehicle across views and retrieve relevant moments with natural-language queries.', work: ['Integrated YOLOv8 detection with ByteTrack tracking and deep-ensemble person/vehicle re-identification.', 'Implemented cross-camera identity association and trajectory post-processing with self-attention-based feature fusion and piecewise trajectory compression.', 'Built an agentic retrieval path combining SigLIP2 vector search, metadata filtering, and Qwen3-VL visual verification.'], outcome: 'A CCTV analytics and natural-language retrieval pipeline for multi-camera tracking and visual verification. The current CV does not include public metrics or a demo link.', stack: 'YOLOv8 · ByteTrack · FAISS · SigLIP2 · Qwen3-VL' },
  marn: { context: 'Many neural network training workflows optimize a large set of parameters directly. MaRN explores a latent parameterization with manifold regularization to reduce trainable parameters.', work: ['Developed a latent parameterization framework for neural network training.', 'Investigated stability, smoothness, and alignment-based regularization.', 'Evaluated across image classification, deepfake detection, and time-series forecasting.'], outcome: 'The CV reports up to 274× fewer trainable parameters and 98.10% MNIST accuracy with 4,080 parameters, compared with 537,748 in conventional training.', stack: 'Python · PyTorch · ML systems' },
  metalgraphs: { context: 'A project to understand tensor operations, automatic differentiation, and GPU execution by building a small tensor library.', work: ['Built a PyTorch-inspired tensor library.', 'Implemented automatic differentiation.', 'Created optimized compute graphs for GPU execution using Apple Metal.'], outcome: 'A compact tensor and compute-graph system aimed at Metal GPU execution. No public benchmark is listed in the supplied CV.', stack: 'Python · C++ · Objective-C · Metal' },
  'rlvsl-snn': { context: 'A paper implementation exploring biologically inspired visual processing with spiking neural networks.', work: ['Implemented a retina–LGN–V1 spiking neural network architecture for image feature extraction.', 'Explored temporal spike encoding and spiking neuron models for visual representation and processing.'], outcome: 'An implementation and exploration of temporal spiking representations. The CV does not report quantitative evaluation results.', stack: 'Python · PyTorch · Spiking neural networks' },
}

export function generateStaticParams() { return projects.map((project) => ({ slug: project.slug })) }

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const project = projects.find((item) => item.slug === slug)
  return project ? { title: `${project.title} — Arjun Manjunath`, description: project.description } : {}
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const project = projects.find((item) => item.slug === slug)
  const detail = details[slug]
  if (!project || !detail) notFound()
  return <><SiteNav active="Work"/><main className="page-shell interior-page case-study" id="main-content"><Link href="/projects" className="back-link">← All projects</Link><p className="eyebrow">PROJECT / {project.number}</p><h1 className="page-title">{project.title}<span className="title-period">.</span></h1><p className="page-intro">{project.subtitle}</p><div className="case-study-visual"><ProjectVisual kind={project.visual}/></div><div className="case-study-grid"><article><h2>Context</h2><p>{detail.context}</p><h2>What I worked on</h2><ul>{detail.work.map((item) => <li key={item}>{item}</li>)}</ul><h2>Outcome</h2><p>{detail.outcome}</p><h2>Tools and methods</h2><p className="case-stack">{detail.stack}</p></article><aside className="case-aside"><span className="micro-label">AT A GLANCE</span><h3>{project.title}</h3><p>{project.description}</p><div className="tag-list">{project.tags.map((tag) => <span className="tag" key={tag}>{tag}</span>)}</div></aside></div></main><SiteFooter/></>
}
