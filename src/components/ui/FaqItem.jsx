import { useId, useState } from 'react'
import { getContent } from '../../content/pageContent.js'

const renderLines = (record) => record.lines.map((line, index) => (
  <span key={`${record.id}-${index}`}>
    {line}
    {index < record.lines.length - 1 ? <br /> : null}
  </span>
))

export default function FaqItem({ item }) {
  const reactId = useId().replaceAll(':', '')
  const [isOpen, setIsOpen] = useState(item.defaultOpenAtReference)
  const number = getContent(item.numberRecordId)
  const question = getContent(item.questionRecordId)
  const answer = getContent(item.answerRecordId)
  const triggerId = `${item.id}-trigger-${reactId}`
  const panelId = `${item.id}-panel-${reactId}`

  return (
    <article
      className={`faq-item faq-item--${item.id}`}
      data-content-ids={[number.id, question.id, answer.id].join(' ')}
      data-pending-ids={item.pendingIds.join(' ')}
    >
      <span className="faq-item__number" aria-hidden="true">
        {number.value}
      </span>
      <h3 className="faq-item__heading">
        <button
          className="faq-item__trigger"
          id={triggerId}
          type="button"
          aria-expanded={isOpen}
          aria-controls={panelId}
          onClick={() => setIsOpen((open) => !open)}
        >
          {renderLines(question)}
          <span className="faq-item__state" aria-hidden="true">
            {isOpen ? '−' : '+'}
          </span>
        </button>
      </h3>
      <div
        className="faq-item__panel"
        id={panelId}
        role="region"
        aria-labelledby={triggerId}
        hidden={!isOpen}
      >
        <p>{renderLines(answer)}</p>
      </div>
    </article>
  )
}
