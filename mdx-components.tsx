import type { MDXComponents } from 'mdx/types'
import { InteractiveDemo } from '@/components/interactive-demo'

const components: MDXComponents = {
  InteractiveDemo,
}

export function useMDXComponents(): MDXComponents {
  return components
}
