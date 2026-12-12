import Image from 'next/image'
import { sitePath } from '@/lib/site-url'

const descriptions = {
  traffic: 'A teal tracking box follows the same vehicle across three camera views.',
  manifold: 'A single latent coordinate traces a curved path across a surface in weight space.',
  metal: 'Two tensors feed a matrix multiplication whose output is divided into GPU tiles.',
  spikes: 'Illustrative spike trains carry visual signals from retina through LGN to V1.',
  palamedes: 'Direct training adjusts the weights themselves. Mapped training projects a shorter trainable vector into the same layer shape.',
}

export function ProjectVisual({ kind }: { kind: keyof typeof descriptions }) {
  return <Image className="project-plate" src={sitePath(`/figures/projects/${kind}.webp`)}
    width={1200} height={kind === "palamedes" ? 614 : 675} alt={descriptions[kind]} />
}
