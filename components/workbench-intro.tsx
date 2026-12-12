'use client'

import Link from 'next/link'
import { useState } from 'react'

const entries = [
  {
    question: 'Where have I seen this car?',
    note: 'I designed TrafficViz for large-scale CCTV networks. It traces a vehicle’s route across cameras using a plain-language description of the vehicle and an aggregate location.',
    project: 'TrafficViz',
    slug: 'trafficviz',
  },
  {
    question: 'How few weights will do?',
    note: 'I built MaRN to make mapping networks easier to use. Both projects grew out of one question: if the weights lie on a much smaller d-dimensional manifold, why optimize over the entire D-dimensional parameter space?',
    project: 'MaRN',
    slug: 'marn',
  },
  {
    question: 'Do you really understand how PyTorch works?',
    note: 'I built MetalGraphs, a small tensor library with GPU acceleration through Apple’s Metal API, to learn how autodiff works, what it costs to dispatch a kernel, and how to optimize a compute graph.',
    project: 'MetalGraphs',
    slug: 'metalgraphs',
  },
]

export function WorkbenchIntro() {
  const [index, setIndex] = useState(0)
  const entry = entries[index]
  return (
    <div>
      <p className="bench-byline">IIIT Kottayam</p>
      <h1>Arjun Manjunath</h1>
      <div aria-live="polite" aria-atomic="true">
        <h2 className="bench-question">{entry.question}</h2>
        <p className="home-bio">{entry.note}</p>
      </div>
      <div className="bench-controls">
        <button type="button" onClick={() => setIndex((index + 1) % entries.length)}>
          <span className="bench-dial" aria-hidden="true" style={{ transform: `rotate(${index * 120}deg)` }} />
          Next question
        </button>
        <Link className="text-link" href={`/projects/${entry.slug}`}>Explore {entry.project} ↗</Link>
      </div>
    </div>
  )
}
