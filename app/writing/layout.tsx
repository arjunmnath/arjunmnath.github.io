import { SiteFooter } from '@/components/site-footer'

export default function WritingLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <>{children}<SiteFooter /></>
}
