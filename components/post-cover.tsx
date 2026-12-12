import { sitePath } from '@/lib/site-url'
import Image from 'next/image'

export function PostCover({ slug, hero = false }: { slug: string; hero?: boolean }) {
  return (
    <Image className="post-cover" src={sitePath(`/covers/${slug}.webp`)} alt=""
      width={1200} height={800} loading={hero ? 'eager' : 'lazy'}
      sizes={hero ? '100vw' : '(max-width: 700px) 32vw, 220px'} />
  )
}
