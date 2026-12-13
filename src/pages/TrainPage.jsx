import { useMemo, useState } from 'react'
import { useAuth } from '../auth/AuthContext'
import { sources } from '../data/sources'
import {
  TRAIN_DISCLAIMER,
  TRAIN_PILLARS,
  TRAIN_TOPICS,
  getTrainTopicBySlug,
  getTrainTopicByTab,
} from '../data/trainCatalog'
import { pathForTab } from '../data/seo'
import { getPinnedTrainPlan, setPinnedTrainPlan } from '../lib/trainPrefs'

function handleTabClick(event, tab, onOpenTab) {
  if (
    !onOpenTab ||
    event.metaKey ||
    event.ctrlKey ||
    event.shiftKey ||
    event.altKey
  ) {
    return
  }
  event.preventDefault()
  onOpenTab(tab)
}

function TrainLink({ tab, onOpenTab, children, className = 'seo-intro-link' }) {
  return (
    <a
      className={className}
      href={pathForTab(tab)}
      onClick={(event) => handleTabClick(event, tab, onOpenTab)}
    >
      {children}
    </a>
  )
}

function SourceList({ sourceIds, onOpenTab }) {
  const rows = (sourceIds || [])
    .map((id) => sources.find((row) => row.id === id))
    .filter(Boolean)
  if (!rows.length) return null
  return (
    <section className="about-section" aria-labelledby="train-sources-heading">
      <h2 id="train-sources-heading" className="result-section-title">
        Sources
      </h2>
      <p className="calc-hint">
        Same citations as{' '}
        <TrainLink tab="sources-methodology" onOpenTab={onOpenTab}>
          Sources &amp; Methodology
        </TrainLink>
        .
      </p>
      <ul className="train-source-list">
        {rows.map((row) => (
          <li key={row.id}>
            <a href={row.url} target="_blank" rel="noreferrer">
              {row.title}
            </a>
            <span className="train-source-cat"> — {row.category}</span>
          </li>
        ))}
      </ul>
    </section>
  )
}

function PlanCard({ plan, pinned, onPin, isAuthenticated, onOpenTab }) {
  return (
    <article className="train-plan">
      <header className="train-plan-head">
        <div>
          <h3 className="train-plan-title">{plan.name}</h3>
          <p className="train-plan-meta">
            {plan.days}
            {plan.who ? ` · ${plan.who}` : ''}
          </p>
        </div>
        {isAuthenticated ? (
          <button
            type="button"
            className={`btn btn-ghost train-pin-btn${pinned ? ' is-on' : ''}`}
            onClick={() => onPin(plan.name)}
          >
            {pinned ? 'Pinned on this device' : 'Pin this plan'}
          </button>
        ) : (
          <TrainLink tab="signup" onOpenTab={onOpenTab} className="calc-hint">
            Sign in to pin a plan
          </TrainLink>
        )}
      </header>
      <ol className="train-week">
        {(plan.week || []).map((block) => (
          <li key={`${block.day}-${block.title}`} className="train-session">
            <p className="train-session-day">{block.day}</p>
            <p className="train-session-title">{block.title}</p>
            {(block.items || []).length ? (
              <ul className="train-session-items">
                {block.items.map((row) => (
                  <li key={`${row.name}-${row.work}`}>
                    <span className="train-item-name">{row.name}</span>
                    {row.work ? (
                      <span className="train-item-work">{row.work}</span>
                    ) : null}
                    {row.rest ? (
                      <span className="train-item-rest">Rest {row.rest}</span>
                    ) : null}
                    {row.notes ? (
                      <span className="train-item-notes">{row.notes}</span>
                    ) : null}
                  </li>
                ))}
              </ul>
            ) : null}
          </li>
        ))}
      </ol>
    </article>
  )
}

function TrainHub({ onOpenTab, pinned }) {
  const pinnedTopic = pinned
    ? TRAIN_TOPICS.find((t) => t.id === pinned.topicId)
    : null
  return (
    <main className="page train-page">
      <header className="page-header">
        <p className="page-eyebrow">Practice</p>
        <h1>Train</h1>
        <p className="page-lead">
          Short templates for the tests this site already scores. Pick a goal,
          follow a Foundation block, then retest on the same calculator.
        </p>
        <p className="calc-hint">{TRAIN_DISCLAIMER}</p>
      </header>

      {pinnedTopic ? (
        <p className="train-pinned-banner" role="status">
          Pinned: {pinned.planName} —{' '}
          <TrainLink tab={pinnedTopic.tab} onOpenTab={onOpenTab}>
            {pinnedTopic.title}
          </TrainLink>
        </p>
      ) : null}

      <div className="train-pillar-grid">
        {TRAIN_PILLARS.map((pillar) => (
          <section
            key={pillar.id}
            className="train-pillar"
            aria-labelledby={`train-pillar-${pillar.id}`}
          >
            <h2
              id={`train-pillar-${pillar.id}`}
              className="groups-section-title"
            >
              {pillar.title}
            </h2>
            <p className="calc-hint">{pillar.blurb}</p>
            <ul className="train-topic-links">
              {pillar.topicIds.map((id) => {
                const topic = TRAIN_TOPICS.find((row) => row.id === id)
                if (!topic) return null
                return (
                  <li key={id}>
                    <TrainLink
                      tab={topic.tab}
                      onOpenTab={onOpenTab}
                      className="train-topic-link"
                    >
                      {topic.title}
                    </TrainLink>
                  </li>
                )
              })}
            </ul>
          </section>
        ))}
      </div>

      <p className="calc-hint">
        Formulas and datasets:{' '}
        <TrainLink tab="sources-methodology" onOpenTab={onOpenTab}>
          Sources &amp; Methodology
        </TrainLink>
        {' · '}
        <TrainLink tab="calculators" onOpenTab={onOpenTab}>
          Calculators
        </TrainLink>
      </p>
    </main>
  )
}

function TrainTopic({ topic, onOpenTab }) {
  const { isAuthenticated } = useAuth()
  const [pin, setPin] = useState(() => getPinnedTrainPlan())
  const sourceIds = topic.sourceIds
  const pinnedHere =
    pin?.topicId === topic.id ? pin.planName : ''

  const onPin = (planName) => {
    if (pinnedHere === planName) {
      setPinnedTrainPlan('', '')
      setPin(null)
      return
    }
    setPinnedTrainPlan(topic.id, planName)
    setPin({ topicId: topic.id, planName })
  }

  return (
    <main className="page train-page">
      <header className="page-header">
        <p className="page-eyebrow">Train</p>
        <p>
          <TrainLink tab="train" onOpenTab={onOpenTab} className="btn btn-ghost groups-back">
            ← All Train
          </TrainLink>
        </p>
        <h1>{topic.title}</h1>
        <p className="page-lead">{topic.lead}</p>
        <div className="confirm-actions">
          {topic.calculatorTab ? (
            <TrainLink
              tab={topic.calculatorTab}
              onOpenTab={onOpenTab}
              className="btn btn-primary"
            >
              {topic.calculatorLabel || 'Open calculator'}
            </TrainLink>
          ) : null}
          {topic.guideTab ? (
            <TrainLink
              tab={topic.guideTab}
              onOpenTab={onOpenTab}
              className="btn btn-ghost"
            >
              {topic.guideLabel || 'Guide'}
            </TrainLink>
          ) : null}
          {isAuthenticated ? (
            <TrainLink
              tab="habits"
              onOpenTab={onOpenTab}
              className="btn btn-ghost"
            >
              Log in Habits
            </TrainLink>
          ) : null}
        </div>
        <p className="calc-hint">{TRAIN_DISCLAIMER}</p>
      </header>

      {(topic.teaching || []).length ? (
        <section className="about-section" aria-labelledby="train-teach-heading">
          <h2 id="train-teach-heading" className="result-section-title">
            What to know
          </h2>
          {topic.teaching.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </section>
      ) : null}

      {(topic.plans || []).map((plan) => (
        <PlanCard
          key={plan.name}
          plan={plan}
          pinned={pinnedHere === plan.name}
          onPin={onPin}
          isAuthenticated={isAuthenticated}
          onOpenTab={onOpenTab}
        />
      ))}

      {topic.retest ? (
        <section className="about-section" aria-labelledby="train-retest-heading">
          <h2 id="train-retest-heading" className="result-section-title">
            Retest
          </h2>
          <p>{topic.retest}</p>
        </section>
      ) : null}

      {(topic.related || []).length ? (
        <nav className="train-related" aria-label="Related">
          {topic.related.map((row) => (
            <TrainLink key={row.tab} tab={row.tab} onOpenTab={onOpenTab}>
              {row.label}
            </TrainLink>
          ))}
        </nav>
      ) : null}

      <SourceList sourceIds={sourceIds} onOpenTab={onOpenTab} />
    </main>
  )
}

function TrainPage({ onOpenTab, activeTab }) {
  const pinned = useMemo(() => getPinnedTrainPlan(), [])
  const topic =
    getTrainTopicByTab(activeTab) ||
    (typeof window !== 'undefined'
      ? getTrainTopicBySlug(
          window.location.pathname.replace(/^\/train\/?/, '').replace(/\/$/, ''),
        )
      : null)

  if (activeTab === 'train' || !topic) {
    if (activeTab && activeTab !== 'train' && !topic) {
      return (
        <main className="page train-page">
          <header className="page-header">
            <h1>Train topic not found</h1>
            <p>
              <TrainLink tab="train" onOpenTab={onOpenTab}>
                Back to Train
              </TrainLink>
            </p>
          </header>
        </main>
      )
    }
    return <TrainHub onOpenTab={onOpenTab} pinned={pinned} />
  }

  return <TrainTopic topic={topic} onOpenTab={onOpenTab} />
}

export default TrainPage
