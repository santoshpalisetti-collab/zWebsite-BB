import { externalLinks } from '../../config/externalLinks.js'
import { internalTargets } from '../../config/navigation.js'
import { getContent } from '../../content/pageContent.js'
import { classNames } from './classNames.js'

export function CtaLink({ className, contentId, destinationKey, external = false, measurementId, variant = 'navy' }) {
  const content = getContent(contentId)
  const destination = external ? externalLinks[destinationKey] : internalTargets[destinationKey]
  const sharedProps = {
    className: classNames('cta-link', `cta-link--${variant}`, className),
    'data-content-id': contentId,
    'data-destination-key': destinationKey,
    'data-measurement-id': measurementId,
    'data-pending-ids': destination?.pendingIds?.join(' '),
  }

  if (!destination?.href || destination.enabled === false) {
    return (
      <span {...sharedProps} aria-disabled="true" role="link">
        {content.value}
      </span>
    )
  }

  return (
    <a
      {...sharedProps}
      href={destination.href}
      rel={external && destination.openMode === 'new-tab' ? 'noopener noreferrer' : undefined}
      target={external && destination.openMode === 'new-tab' ? '_blank' : undefined}
    >
      {content.value}
    </a>
  )
}
