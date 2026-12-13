import assert from 'node:assert/strict'
import { describe, it } from 'node:test'
import { sources } from './sources.js'
import {
  TRAIN_PILLARS,
  TRAIN_TOPICS,
  buildTrainTopicSeo,
  getTrainTopicBySlug,
  isTrainTab,
  parseTrainPath,
  photoForTrainPillar,
  photoForTrainTopic,
  trainLinkForCalculator,
} from './trainCatalog.js'
import { PAGE_SEO, pathForTab, resolveSeoRoute } from './seo.js'

describe('train catalog', () => {
  it('has unique slugs and tabs', () => {
    const slugs = TRAIN_TOPICS.map((t) => t.slug)
    const tabs = TRAIN_TOPICS.map((t) => t.tab)
    assert.equal(new Set(slugs).size, slugs.length)
    assert.equal(new Set(tabs).size, tabs.length)
  })

  it('only cites sources that exist on Sources & Methodology', () => {
    const known = new Set(sources.map((s) => s.id))
    for (const topic of TRAIN_TOPICS) {
      assert.ok(
        (topic.sourceIds || []).length > 0,
        `${topic.id} needs citations`,
      )
      for (const id of topic.sourceIds || []) {
        assert.ok(known.has(id), `${topic.id} cites missing source ${id}`)
      }
    }
  })

  it('cites training-science papers, not only calculator formulas', () => {
    const training = new Set([
      'acsm-resistance',
      'acsm-quantity',
      'seiler-polarized',
      'concurrent-training',
      'rpe-rir',
      'tanaka-seals',
      'issn-protein',
      'tactical-training',
    ])
    assert.ok(sources.some((row) => row.id === 'helgerud-vo2'))
    for (const id of training) {
      assert.ok(
        sources.some((row) => row.id === id),
        `missing source ${id}`,
      )
    }
    for (const topic of TRAIN_TOPICS) {
      const hit = (topic.sourceIds || []).some((id) => training.has(id))
      assert.ok(hit, `${topic.id} should cite a training-science source`)
    }
  })

  it('does not reuse Habits photos as Train art', () => {
    for (const topic of TRAIN_TOPICS) {
      const src = photoForTrainTopic(topic.id)
      assert.match(src, /^\/train\/.+\.jpg$/)
      assert.equal(src.includes('/habits/'), false)
    }
    for (const pillar of TRAIN_PILLARS) {
      const src = photoForTrainPillar(pillar.id)
      assert.match(src, /^\/train\/.+\.jpg$/)
      assert.equal(src.includes('/habits/'), false)
    }
    assert.equal(photoForTrainTopic('squat'), photoForTrainPillar('strength'))
    assert.equal(photoForTrainTopic('vo2'), photoForTrainPillar('endurance'))
    assert.equal(photoForTrainTopic('fran'), photoForTrainPillar('assessments'))
  })

  it('gives every topic a warmup, progression rule, and non-empty sessions', () => {
    for (const topic of TRAIN_TOPICS) {
      assert.ok(topic.warmup, `${topic.id} needs warmup`)
      assert.ok(topic.progress, `${topic.id} needs progress`)
      assert.ok(topic.block, `${topic.id} needs a time block`)
      for (const plan of topic.plans || []) {
        for (const sess of plan.week || []) {
          assert.ok(
            (sess.items || []).length > 0,
            `${topic.id} ${plan.name} ${sess.day} has no work`,
          )
        }
      }
    }
  })

  it('pillar topic ids resolve', () => {
    assert.equal(TRAIN_PILLARS.filter((p) => p.featured).length, 4)
    for (const pillar of TRAIN_PILLARS) {
      assert.ok(pillar.entryId, `pillar ${pillar.id} needs entryId`)
      assert.ok(
        pillar.topicIds.includes(pillar.entryId),
        `pillar ${pillar.id} entryId not in topicIds`,
      )
      for (const id of pillar.topicIds) {
        assert.ok(
          TRAIN_TOPICS.some((t) => t.id === id),
          `pillar ${pillar.id} missing topic ${id}`,
        )
      }
    }
  })

  it('maps calculators to Train topics', () => {
    assert.equal(trainLinkForCalculator('scoring').tab, 'train-score')
    assert.equal(trainLinkForCalculator('fran').tab, 'train-fran')
    assert.equal(trainLinkForCalculator('army-aft').tab, 'train-army-aft')
    assert.equal(trainLinkForCalculator('unknown'), null)
  })

  it('routes /train and /train/squat', () => {
    assert.equal(parseTrainPath('/train').hub, true)
    assert.equal(getTrainTopicBySlug('squat').tab, 'train-squat')
    assert.equal(isTrainTab('train-fran'), true)
    assert.equal(pathForTab('train'), '/train')
    assert.equal(pathForTab('train-running'), '/train/running')
    assert.equal(resolveSeoRoute('/train/fran').seoId, 'train-fran')
    assert.equal(resolveSeoRoute('/train/not-a-topic').matched, false)
  })

  it('builds SEO entries for every topic', () => {
    const entries = buildTrainTopicSeo()
    assert.equal(Object.keys(entries).length, TRAIN_TOPICS.length)
    assert.equal(PAGE_SEO['train-murph'].path, '/train/murph')
    assert.equal(PAGE_SEO['train-murph'].renderTab, 'train')
  })
})
