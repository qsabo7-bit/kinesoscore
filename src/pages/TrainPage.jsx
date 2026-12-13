import { useState } from 'react'
import { useAuth } from '../auth/AuthContext'
import { sources } from '../data/sources'
import {
  TRAIN_DISCLAIMER,
  TRAIN_PILLARS,
  TRAIN_TOPICS,
  getTrainTopicBySlug,
  getTrainTopicByTab,
  photoForTrainPillar,
  photoForTrainTopic,
} from '../data/trainCatalog'
import { pathForTab } from '../data/seo'
import { handleNavLinkClick } from '../lib/navLinkClick'
import { getPinnedTrainPlan, setPinnedTrainPlan } from '../lib/trainPrefs'

function TrainLink({ tab, onOpenTab, children, className = 'seo-intro-link' }) {
  return (
    <a
      className={className}
      href={pathForTab(tab)}
      onClick={(event) => handleNavLinkClick(event, tab, onOpenTab)}
    >
      {children}
    </a>
  )
}

function TrainPhoto({ src, label, className = '' }) {
  const hasPhoto = Boolean(src)
  return (
    <div
      className={`train-photo${hasPhoto ? ' has-image' : ' is-slot'}${className ? ` ${className}` : ''}`}
      style={hasPhoto ? { '--train-photo': `url(${src})` } : undefined}
      aria-hidden="true"
    >
      {!hasPhoto && label ? (
        <span className="train-photo-slot">{label}</span>
      ) : null}
    </div>
  )
}

function SourceList({ sourceIds, onOpenTab }) {
  const rows = (sourceIds || [])
    .map((id) => sources.find((row) => row.id === id))
    .filter(Boolean)
  if (!rows.length) return null
  return (
    <section className="train-sources" aria-labelledby="train-sources-heading">
      <h2 id="train-sources-heading" className="result-section-title">
        Sources
      </h2>
      <p className="calc-hint">
        Papers and guidelines used on this page.{' '}
        <TrainLink tab="sources-methodology" onOpenTab={onOpenTab}>
          All citations on Sources &amp; Methodology
        </TrainLink>
        .
      </p>
      <ul className="train-source-list">
        {rows.map((row) => (
          <li key={row.id}>
            <a href={row.url} target="_blank" rel="noreferrer">
              {row.title}
            </a>
          </li>
        ))}
      </ul>
    </section>
  )
}

function isMilestoneDay(day) {
  return /week|after|retest/i.test(String(day || ''))
}

function PlanCard({ plan, pinned, onPin, isAuthenticated }) {
  return (
    <article className="train-plan">
      <header className="train-plan-head">
        <div>
          <p className="train-plan-kicker">Plan</p>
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
            aria-pressed={pinned}
            onClick={() => onPin(plan.name)}
          >
            {pinned ? 'Pinned' : 'Pin'}
          </button>
        ) : null}
      </header>
      <ol className="train-week">
        {(plan.week || []).map((block) => (
          <li
            key={`${block.day}-${block.title}`}
            className={`train-session${isMilestoneDay(block.day) ? ' is-milestone' : ''}`}
          >
            <p className="train-session-day">{block.day}</p>
            <p className="train-session-title">{block.title}</p>
            {(block.items || []).length ? (
              <ul className="train-session-items">
                {block.items.map((row) => (
                  <li key={`${row.name}-${row.work}`}>
                    <span className="train-item-row">
                      <span className="train-item-name">{row.name}</span>
                      {row.work ? (
                        <span className="train-item-work">{row.work}</span>
                      ) : null}
                    </span>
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

function PathCard({ pillar, onOpenTab, compact = false }) {
  const photo = photoForTrainPillar(pillar.id)
  const entry =
    TRAIN_TOPICS.find((topic) => topic.id === pillar.entryId) ||
    TRAIN_TOPICS.find((topic) => topic.id === pillar.topicIds[0])
  if (!entry) return null
  return (
    <TrainLink tab={entry.tab} onOpenTab={onOpenTab} className="train-path">
      <span
        className={`train-path-card${compact ? ' is-compact' : ''}`}
        data-path={pillar.id}
      >
        <TrainPhoto src={photo} className="train-path-photo" />
        <span className="train-path-copy">
          <span className="train-path-title">{pillar.title}</span>
          <span className="train-path-hook">{pillar.hook}</span>
          <span className="train-path-meta">{pillar.cadence}</span>
        </span>
      </span>
    </TrainLink>
  )
}

function TrainHub({ onOpenTab, pinned }) {
  const pinnedTopic = pinned
    ? TRAIN_TOPICS.find((t) => t.id === pinned.topicId)
    : null
  const featured = TRAIN_PILLARS.filter((pillar) => pillar.featured)
  const more = TRAIN_PILLARS.filter((pillar) => !pillar.featured)

  return (
    <main className="page train-page train-choose-page">
      <header className="train-choose-head">
        <p className="page-eyebrow">Train</p>
        <h1>Choose your path</h1>
        <p className="page-lead">
          Pick a path. Follow the week. Retest on the same calculator.
        </p>
      </header>

      {pinnedTopic ? (
        <p className="train-pinned-banner" role="status">
          Pinned: {pinned.planName} —{' '}
          <TrainLink tab={pinnedTopic.tab} onOpenTab={onOpenTab}>
            Open {pinnedTopic.title}
          </TrainLink>
        </p>
      ) : null}

      <div className="train-path-grid" aria-label="Training paths">
        {featured.map((pillar) => (
          <PathCard key={pillar.id} pillar={pillar} onOpenTab={onOpenTab} />
        ))}
      </div>

      {more.length ? (
        <section className="train-more" aria-labelledby="train-more-heading">
          <h2 id="train-more-heading" className="train-more-heading">
            Military &amp; fuel
          </h2>
          <div className="train-path-grid train-path-grid-more">
            {more.map((pillar) => (
              <PathCard
                key={pillar.id}
                pillar={pillar}
                onOpenTab={onOpenTab}
                compact
              />
            ))}
          </div>
        </section>
      ) : null}

      <p className="calc-hint train-foot">{TRAIN_DISCLAIMER}</p>
      <p className="calc-hint train-foot">
        <TrainLink tab="scoring" onOpenTab={onOpenTab}>
          Get your score
        </TrainLink>
        {' · '}
        <TrainLink tab="sources-methodology" onOpenTab={onOpenTab}>
          Sources &amp; Methodology
        </TrainLink>
      </p>
    </main>
  )
}

function RelatedChips({ topic, onOpenTab }) {
  const rows = (topic.related || []).filter((row) => row.tab !== topic.tab)
  if (!rows.length) return null
  return (
    <nav className="train-related" aria-label="Related plans">
      {rows.map((row) => (
        <TrainLink
          key={row.tab}
          tab={row.tab}
          onOpenTab={onOpenTab}
          className="train-related-chip"
        >
          {row.label}
        </TrainLink>
      ))}
    </nav>
  )
}

function TrainTopic({ topic, onOpenTab }) {
  const { isAuthenticated } = useAuth()
  const [pin, setPin] = useState(() => getPinnedTrainPlan())
  const sourceIds = topic.sourceIds
  const pinnedHere = pin?.topicId === topic.id ? pin.planName : ''
  const photo = photoForTrainTopic(topic.id)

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
    <main className="page train-page train-topic-page">
      <header className={`train-topic-hero${photo ? ' has-photo' : ''}`}>
        {photo ? (
          <TrainPhoto
            src={photo}
            label={topic.title}
            className="train-topic-photo"
          />
        ) : null}
        <div className="train-topic-hero-copy">
          <TrainLink
            tab="train"
            onOpenTab={onOpenTab}
            className="btn btn-ghost groups-back train-back"
          >
            All paths
          </TrainLink>
          <p className="page-eyebrow">Train</p>
          <h1>{topic.title}</h1>
          <p className="page-lead">{topic.lead}</p>
          <p className="train-hero-tools">
            {topic.calculatorTab ? (
              <TrainLink
                tab={topic.calculatorTab}
                onOpenTab={onOpenTab}
                className="train-nudge-link"
              >
                {topic.calculatorLabel || 'Open calculator'}
              </TrainLink>
            ) : null}
            {topic.calculatorTab && topic.guideTab ? (
              <span className="train-hero-tools-sep" aria-hidden="true">
                ·
              </span>
            ) : null}
            {topic.guideTab ? (
              <TrainLink
                tab={topic.guideTab}
                onOpenTab={onOpenTab}
                className="train-nudge-link"
              >
                {topic.guideLabel || 'Guide'}
              </TrainLink>
            ) : null}
          </p>
          <RelatedChips topic={topic} onOpenTab={onOpenTab} />
        </div>
      </header>

      {topic.warmup || topic.progress ? (
        <section className="train-how" aria-labelledby="train-how-heading">
          <h2 id="train-how-heading" className="result-section-title">
            How to run this
          </h2>
          {topic.block ? (
            <p className="train-how-block">{topic.block}</p>
          ) : null}
          {topic.warmup ? (
            <p>
              <strong>Warm-up.</strong> {topic.warmup}
            </p>
          ) : null}
          {topic.progress ? (
            <p>
              <strong>Progress.</strong> {topic.progress}
            </p>
          ) : null}
          {!isAuthenticated ? (
            <p className="train-how-pin">
              <TrainLink tab="signup" onOpenTab={onOpenTab}>
                Sign in
              </TrainLink>{' '}
              to pin a plan to Train.
            </p>
          ) : null}
        </section>
      ) : null}

      {(topic.plans || []).map((plan) => (
        <PlanCard
          key={plan.name}
          plan={plan}
          pinned={pinnedHere === plan.name}
          onPin={onPin}
          isAuthenticated={isAuthenticated}
        />
      ))}

      {(topic.teaching || []).length ? (
        <section className="train-teach" aria-labelledby="train-teach-heading">
          <h2 id="train-teach-heading" className="result-section-title">
            What to know
          </h2>
          <ol className="train-insights">
            {topic.teaching.map((p, index) => (
              <li key={p} className="train-insight">
                <span className="train-insight-n">{index + 1}</span>
                <p>{p}</p>
              </li>
            ))}
          </ol>
        </section>
      ) : null}

      {topic.retest ? (
        <section className="train-retest" aria-labelledby="train-retest-heading">
          <h2 id="train-retest-heading">Retest</h2>
          <p>{topic.retest}</p>
          {topic.calculatorTab ? (
            <TrainLink
              tab={topic.calculatorTab}
              onOpenTab={onOpenTab}
              className="btn btn-primary"
            >
              {topic.calculatorLabel || 'Open calculator'}
            </TrainLink>
          ) : null}
        </section>
      ) : null}

      <SourceList sourceIds={sourceIds} onOpenTab={onOpenTab} />
    </main>
  )
}

function TrainPage({ onOpenTab, activeTab }) {
  const pinned = getPinnedTrainPlan()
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
