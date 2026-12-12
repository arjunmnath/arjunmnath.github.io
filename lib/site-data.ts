export const projects = [
  {
    number: '01',
    slug: 'trafficviz',
    title: 'TrafficViz',
    subtitle: 'Multi-camera analytics & natural-language video search',
    description:
      'A CCTV analytics pipeline combining detection, tracking, cross-camera identity association, and visual-language retrieval.',
    tags: ['Computer vision', 'Tracking', 'VLM'],
    visual: 'traffic' as const,
  },
  {
    number: '02',
    slug: 'marn',
    title: 'MaRN — Manifold Regularized Networks',
    subtitle: 'Parameter-efficient learning through latent structure',
    description:
      'A latent parameterization framework that reduced trainable parameters by up to 274× across several learning tasks.',
    tags: ['PyTorch', 'ML systems', 'Representation learning'],
    visual: 'manifold' as const,
  },
  {
    number: '03',
    slug: 'metalgraphs',
    title: 'MetalGraphs',
    subtitle: 'A small tensor library built for Apple GPUs',
    description:
      'A PyTorch-inspired tensor library with automatic differentiation and compute graphs optimized for Metal.',
    tags: ['C++', 'Metal', 'GPU computing'],
    visual: 'metal' as const,
  },
  {
    number: '04',
    slug: 'rlvsl-snn',
    title: 'RLVSL-SNN',
    subtitle: 'A spiking neural network paper implementation',
    description:
      'An implementation of a retina–LGN–V1 architecture exploring temporal spike encoding for visual representation.',
    tags: ['PyTorch', 'Spiking neural networks'],
    visual: 'spikes' as const,
  },
]

export const experience = [
  {
    role: 'Research Intern',
    place: 'Indian Institute of Technology (BHU)',
    period: '2026',
    detail:
      'Built multi-camera video analytics and an agentic vision-language retrieval pipeline for natural-language CCTV search.',
  },
  {
    role: 'Technical Lead',
    place: 'Google Developer Groups',
    period: '2024 — 2025',
    detail:
      'Organized technical workshops and mentored students in open-source development and applied AI.',
  },
]

export const skills = [
  ['Programming', 'Python, C++, C'],
  ['ML / DL', 'PyTorch, scikit-learn, deep learning'],
  ['Vision', 'Object detection, multi-object tracking, re-identification'],
  ['Systems', 'OpenCV, FAISS, NumPy, Metal, GPU programming'],
]

export const links = {
  email: 'mailto:contact.arjunmnath@gmail.com',
  linkedin: 'https://linkedin.com/in/arjunmnath',
  github: 'https://github.com/arjunmnath',
}

export const publications = [
  {
    title: 'A Comparative Study of Multilingual Transformer-Based Models for Offensive Language Identification in Code-Mixed Malayalam',
    venue: '7th Intl. Conf. on Innovative Trends in IT',
    distinction: 'Best Paper · NLP and Image Processing Track',
    result: 'F1-score: 0.9718',
    note: 'The CV reports this as state-of-the-art performance, surpassing existing benchmarks.',
  },
]

export const writingEntries = [
  { href: '/writing/getting-started', slug: 'getting-started', type: 'SITE GUIDE', readingTime: '5 min read', date: '', title: 'Getting started with this site', description: 'How the portfolio is organized, how to add content, and how to build interactive article blocks.', guide: true },
  { href: '/writing/manifold-search', slug: 'manifold-search', type: 'RESEARCH NOTE', readingTime: '30–45 min read', date: '2026-12-11', title: 'Can we train a language model in a smaller search space?', description: 'Explore how a short vector could generate a transformer’s weights, then work through a proposed test of the idea.', guide: false },
  { href: '/writing/rope-explainer', slug: 'rope-explainer', type: 'EXPLAINER · INTERACTIVE', readingTime: '8 min read', date: '', title: 'How does RoPE give transformers a sense of position?', description: 'Rotate a pair of token vectors to see how their relative positions change an attention score.', guide: false },
]

export const articles = writingEntries.filter(entry => !entry.guide)
