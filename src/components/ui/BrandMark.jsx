import { ContentLines } from './ContentLines.jsx'

export function BrandMark({ className, contentId = 'C-NAV-004' }) {
  return <ContentLines as="span" className={className} contentId={contentId} />
}
