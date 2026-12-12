'use client'

import { useId, useState } from 'react'
import styles from './manifold-demos.module.css'

const side = 15

export function PixelManifoldDemo() {
  const [angle, setAngle] = useState(30)
  const id = useId()
  const radians = angle * Math.PI / 180
  const pixels = Array.from({ length: side * side }, (_, index) => {
    const x = index % side - (side - 1) / 2
    const y = Math.floor(index / side) - (side - 1) / 2
    const along = x * Math.cos(radians) + y * Math.sin(radians)
    const across = -x * Math.sin(radians) + y * Math.cos(radians)
    return Math.exp(-((along - 2) ** 2 / 12 + across ** 2 / 1.8))
  })

  return (
    <figure className={styles.figure} data-interactive-figure>
      <div className={styles.pixels} aria-hidden="true">
        {pixels.map((value, index) => (
          <span key={index} style={{ opacity: value.toFixed(4) }} />
        ))}
      </div>
      <label htmlFor={id}>Rotation <output htmlFor={id}>{angle}°</output></label>
      <input id={id} type="range" min={0} max={360} value={angle}
        onChange={(event) => setAngle(event.currentTarget.valueAsNumber)} />
      <figcaption>One angle determines 225 grayscale values. The blob can rotate, but it cannot change shape or drift independently across the grid.</figcaption>
    </figure>
  )
}

export function WeightSearchDemo() {
  const [goal, setGoal] = useState(0.7)
  const id = useId()
  const [fixed, setFixed] = useState(false)
  const weightY = goal ** 2
  const targetX = fixed ? 0 : goal
  const targetY = fixed ? 1 : weightY
  const squaredError = (goal - targetX) ** 2 + (weightY - targetY) ** 2
  const horizontal = (x: number) => 50 + 44 * x
  const vertical = (y: number) => 86 - 76 * y
  const curve = Array.from({ length: 81 }, (_, index) => -1 + index / 40)
  const markers = [
    { x: goal, y: weightY, className: styles.target },
    { x: targetX, y: 0, className: styles.linear },
    { x: targetX, y: targetY, className: styles.goalRing },
  ]

  return (
    <figure className={styles.figure} data-interactive-figure>
      <button type="button" className={styles.caseButton} aria-pressed={fixed}
        onClick={() => {
          setFixed(!fixed)
          setGoal(fixed ? 0.7 : 0)
        }}>Fix target at (0, 1)</button>
      <div className={styles.plot} aria-hidden="true">
        <div className={styles.line} />
        <span className={styles.verticalLabel}>w₂</span>
        <span className={styles.horizontalLabel}>w₁</span>
        {curve.map((x) => (
          <span key={x} className={styles.curve}
            style={{ left: `${horizontal(x).toFixed(3)}%`, top: `${vertical(x ** 2).toFixed(3)}%` }} />
        ))}
        {markers.map(({ x, y, className }) => (
          <span key={className} className={className}
            style={{ left: `${horizontal(x).toFixed(3)}%`, top: `${vertical(y).toFixed(3)}%` }} />
        ))}
      </div>
      <label htmlFor={id}>{fixed ? 'Latent coordinate z' : 'Target coordinate t'} <output htmlFor={id}>{goal.toFixed(2)}</output></label>
      <input id={id} type="range" min={-1} max={1} step={0.01} value={goal}
        onChange={(event) => setGoal(event.currentTarget.valueAsNumber)} />
      <p className={styles.readout}>Squared distance · best on line {(targetY ** 2).toFixed(3)} · current point on curve {squaredError.toFixed(3)}</p>
      {fixed && <p className={styles.readout}>Gradient along curve {(4 * goal ** 3 - 2 * goal).toFixed(3)}</p>}
      <figcaption>The ring marks the target, the teal dot is the generated weight pair, and the square is the nearest point on the line.
        {fixed ? ' At zero the gradient vanishes. Move the slider slightly in either direction. What happens to the squared distance?' : 'Move the target along the parabola, then fix it above the origin and explore the same curve.'}</figcaption>
    </figure>
  )
}

export function NeighborhoodGrowthDemo() {
  const [radius, setRadius] = useState(0.8)
  const id = useId()
  const separation = 1
  const halfChord = radius > separation
    ? Math.sqrt(radius ** 2 - separation ** 2)
    : 0
  const mass = 2 * (radius + halfChord)
  const slope = radius > separation ? radius / halfChord : radius < separation ? 1 : null
  const scale = 38
  const centerX = 160
  const centerY = 84

  return (
    <figure className={styles.figure} data-interactive-figure>
      <svg viewBox="0 0 320 182" role="img" aria-label="A ball centered on one of two parallel lines">
        <circle cx={centerX} cy={centerY} r={(scale * radius).toFixed(3)}
          fill="var(--paper)" stroke="var(--rule)" strokeDasharray="4 4" />
        {[centerY, centerY + scale].map((y, index) => {
          const extent = scale * (index === 0 ? radius : halfChord)
          return (
            <g key={y}>
              <line x1={12} x2={308} y1={y} y2={y} stroke="var(--muted)" />
              <line x1={(centerX - extent).toFixed(3)} x2={(centerX + extent).toFixed(3)}
                y1={y} y2={y} stroke="var(--teal-dark)" strokeWidth={4} />
            </g>
          )
        })}
        <circle cx={centerX} cy={centerY} r={4} fill="var(--ink)" />
      </svg>
      <label htmlFor={id}>Ball radius <output htmlFor={id}>{radius.toFixed(2)}</output></label>
      <input id={id} type="range" min={0.2} max={2} step={0.05} value={radius}
        onChange={(event) => setRadius(event.currentTarget.valueAsNumber)} />
      <p className={styles.readout}>Captured length {mass.toFixed(2)} · log–log slope {slope === null ? 'undefined at contact' : slope.toFixed(2)}</p>
      <figcaption>Predict what happens as the circle reaches the second line at radius 1. The teal segments show the mass under unit linear density. Both lines are smooth. The slope changes because the ball starts counting a second sheet.</figcaption>
    </figure>
  )
}
