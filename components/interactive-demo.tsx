'use client'

import { useState } from 'react'

export function InteractiveDemo() {
  const [position, setPosition] = useState(6)
  const [frequency, setFrequency] = useState(0.35)
  const phase = position * frequency
  const offset = 3
  const similarity = Math.cos(offset * frequency)
  // Round rendered coordinates so browser and Node math produce matching SVG attributes.
  const angleDegrees = ((phase * 180) / Math.PI).toFixed(3)
  const rotation = `rotate(${angleDegrees} 145 105)`
  const pointX = 180 + offset * (290 / 12)
  const pointY = (108 - similarity * 75).toFixed(3)
  const curve = Array.from({ length: 97 }, (_, index) => {
    const relativeOffset = -6 + index / 8
    const x = 35 + ((relativeOffset + 6) / 12) * 290
    const y = 108 - Math.cos(relativeOffset * frequency) * 75
    return `${index === 0 ? 'M' : 'L'}${x.toFixed(1)} ${y.toFixed(1)}`
  }).join(' ')

  return (
    <figure className="interactive-figure" data-interactive-figure aria-labelledby="rope-figure-title">
      <div className="figure-heading"><span>INTERACTIVE FIGURE 01</span><span id="rope-figure-title">ROTARY PHASE EXPLORER</span></div>
      <div className="demo-grid">
        <div className="plot-panel">
          <h3>Vector rotation by position</h3>
          <svg viewBox="0 0 360 240" role="img" aria-label={`Query vector rotated by position ${position} with frequency ${frequency.toFixed(2)}, phase ${(phase).toFixed(2)} radians`}>
            <defs><pattern id="smallGrid" width="18" height="18" patternUnits="userSpaceOnUse"><path d="M18 0H0V18" fill="none" stroke="var(--rule)" strokeWidth=".7"/></pattern><marker id="arrow" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0 0L6 3 0 6" fill="none" stroke="var(--teal)"/></marker></defs>
            <rect x="45" y="20" width="280" height="190" fill="url(#smallGrid)"/><path d="M45 105h280M145 20v190" stroke="var(--muted)" strokeWidth="1"/><path d="M145 105L272 68" stroke="var(--ink)" strokeWidth="2"/><path d="M145 105L272 68" stroke="var(--teal)" strokeWidth="2" markerEnd="url(#arrow)" transform={rotation}/><path d="M195 105A50 50 0 0 0 190 87" fill="none" stroke="var(--teal)" strokeDasharray="3 3"/><circle cx="145" cy="105" r="3" fill="var(--ink)"/><text x="280" y="68">q</text><text x="281" y="55" fill="var(--teal)">qₘ = R(mθ)q</text><text x="329" y="111">x</text><text x="149" y="14">y</text><text x="196" y="82">mθ</text>
          </svg>
        </div>
        <div className="plot-panel">
          <h3>Relative position changes similarity</h3>
          <svg viewBox="0 0 360 240" role="img" aria-label="Cosine similarity curve with current offset highlighted">
            <defs><pattern id="chartGrid" width="28" height="28" patternUnits="userSpaceOnUse"><path d="M28 0H0V28" fill="none" stroke="var(--rule)" strokeWidth=".7"/></pattern></defs>
            <rect x="35" y="20" width="290" height="175" fill="url(#chartGrid)"/><path d="M35 108h290M180 20v175" stroke="var(--muted)"/><path d={curve} fill="none" stroke="var(--teal)" strokeWidth="2.4"/><path d={`M${pointX} 195V${pointY}`} stroke="var(--teal)" strokeDasharray="4 4"/><circle cx={pointX} cy={pointY} r="5" fill="var(--teal)"/><text x="35" y="216">−6</text><text x="172" y="216">0</text><text x="312" y="216">+6</text><text x="125" y="235">Relative offset n − m</text><text x="45" y="45">similarity</text><text x="204" y="34">offset +{offset}</text><text x="204" y="48">cos({offset}θ) = {similarity.toFixed(2)}</text>
          </svg>
        </div>
      </div>
      <div className="figure-controls">
        <label>Position <span>m = {position}</span><input type="range" min="0" max="12" step="1" value={position} aria-label="Token position" onChange={(event) => setPosition(Number(event.target.value))} /></label>
        <label>Frequency <span>θ = {frequency.toFixed(2)}</span><input type="range" min="0.1" max="0.8" step="0.01" value={frequency} aria-label="Rotation frequency" onChange={(event) => setFrequency(Number(event.target.value))} /></label>
        <button type="button" onClick={() => { setPosition(6); setFrequency(0.35) }}>Reset</button>
      </div>
      <figcaption>Drag a slider to rotate the query vector. The similarity curve shows how a relative offset affects one frequency pair. This 2D view is illustrative; real embeddings rotate many pairs at different frequencies.</figcaption>
    </figure>
  )
}
