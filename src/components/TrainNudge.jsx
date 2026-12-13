import { pathForTab } from '../data/seo'
import { trainLinkForCalculator } from '../data/trainCatalog'
import { handleNavLinkClick } from '../lib/navLinkClick'

function TrainNudge({ calculatorId, onOpenTab, compact = false }) {
  const row = trainLinkForCalculator(calculatorId)
  if (!row) return null
  return (
    <p className={`train-nudge${compact ? ' is-compact' : ''}`}>
      <a
        className="train-nudge-link"
        href={pathForTab(row.tab)}
        onClick={(event) => handleNavLinkClick(event, row.tab, onOpenTab)}
      >
        {row.label}
      </a>
      {compact || !row.hint ? null : (
        <span className="train-nudge-hint"> — {row.hint}</span>
      )}
    </p>
  )
}

export default TrainNudge
