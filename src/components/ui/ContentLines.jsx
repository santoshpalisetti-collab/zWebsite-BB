import { getContent } from '../../content/pageContent.js'
import { classNames } from './classNames.js'

export function ContentLines({ as: Element = 'p', className, contentId, lineClassName }) {
  const content = getContent(contentId)

  return (
    <Element
      className={classNames('content-lines', content.role, className)}
      data-confidence={content.confidence.toLowerCase()}
      data-content-id={content.id}
    >
      {content.lines.map((line, index) => (
        <span className={classNames('content-lines__line', lineClassName)} key={`${content.id}-${index}`}>
          {line}
        </span>
      ))}
    </Element>
  )
}
