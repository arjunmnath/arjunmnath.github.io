export function AiDisclosure({ children }: { children: React.ReactNode }) {
  return (
    <details className="ai-disclosure">
      <summary>AI disclosure</summary>
      <p>{children}</p>
    </details>
  )
}
