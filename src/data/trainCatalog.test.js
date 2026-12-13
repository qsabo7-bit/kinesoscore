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
      for (const id of topic.sourceIds || []) {
        assert.ok(known.has(id), `${topic.id} cites missing source ${id}`)
      }
    }
  })

  it('pillar topic ids resolve', () => {
    for (const pillar of TRAIN_PILLARS) {
      for (const id of pillar.topicIds) {
        assert.ok(
          TRAIN_TOPICS.some((t) => t.id === id),
          `pillar ${pillar.id} missing topic ${id}`,
        )
      }
    }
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
