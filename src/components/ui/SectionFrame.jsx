import { classNames } from './classNames.js'

export function SectionFrame({ as: Element = 'section', children, className, id, sectionKey = id }) {
  return (
    <Element className={classNames('section-frame', className)} data-section={sectionKey} id={id}>
      {children}
    </Element>
  )
}
