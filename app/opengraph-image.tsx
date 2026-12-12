import { ImageResponse } from 'next/og'

export const dynamic = 'force-static'

export const alt = 'Arjun Manjunath — AI and robotics research portfolio'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export default function OpenGraphImage() {
  return new ImageResponse(<div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', padding: '64px', color: '#292925', background: '#f5f2ea', border: '1px solid #c9c5ba' }}><div style={{ display: 'flex', gap: 14, fontSize: 22, letterSpacing: 4, color: '#275a54' }}>AI × ROBOTICS <span style={{ color: '#706f68' }}>/ RESEARCHER</span></div><div style={{ display: 'flex', flexDirection: 'column' }}><div style={{ display: 'flex', alignItems: 'baseline', fontSize: 82, lineHeight: 1.05, fontFamily: 'Georgia, serif' }}>Arjun Manjunath<span style={{ color: '#376f68' }}>.</span></div><div style={{ fontSize: 30, marginTop: 22, color: '#5c5b55' }}>Research · Projects · Interactive field notes</div></div><div style={{ display: 'flex', justifyContent: 'space-between', borderTop: '1px solid #c9c5ba', paddingTop: 18, fontSize: 18, color: '#706f68' }}><span>Research field journal</span><span>arjunmnath</span></div></div>, size)
}
