import { AiDisclosure } from '@/components/ai-disclosure'

export default function PostLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <>
      {children}
      <AiDisclosure>
        AI helped prepare this blog, including cover artwork. On the manifold article, AI also assisted
        with editorial revisions, citation research, interactive examples, and illustrative sketches.
      </AiDisclosure>
    </>
  )
}
