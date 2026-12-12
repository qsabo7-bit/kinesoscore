import assert from 'node:assert/strict'
import { describe, it } from 'node:test'
import { nextGroupNotifyAlerts } from './groupPrefs.js'

describe('group notify alerts', () => {
  it('seeds without alerting on first snapshot', () => {
    const result = nextGroupNotifyAlerts({
      prefs: { logs: true, goals: true },
      cursor: { seeded: false, lastLogAt: '', hitGoals: [] },
      viewerUserId: 'me',
      logs: [
        { user_id: 'them', created_at: '2026-12-12T10:00:00Z' },
      ],
      goalHits: [{ id: 'push', name: 'Push-ups' }],
    })
    assert.deepEqual(result.alerts, [])
    assert.equal(result.cursor.seeded, true)
    assert.equal(result.cursor.lastLogAt, '2026-12-12T10:00:00Z')
    assert.deepEqual(result.cursor.hitGoals, ['push'])
  })

  it('alerts on later logs from others and new goal hits', () => {
    const result = nextGroupNotifyAlerts({
      prefs: { logs: true, goals: true },
      cursor: {
        seeded: true,
        lastLogAt: '2026-12-12T10:00:00Z',
        hitGoals: [],
      },
      viewerUserId: 'me',
      logs: [
        { user_id: 'me', created_at: '2026-12-12T12:00:00Z' },
        { user_id: 'them', created_at: '2026-12-12T11:00:00Z' },
      ],
      goalHits: [{ id: 'push', name: 'Push-ups' }],
    })
    assert.equal(result.alerts.length, 2)
    assert.match(result.alerts[0], /Someone logged/)
    assert.match(result.alerts[1], /Push-ups/)
    assert.equal(result.cursor.lastLogAt, '2026-12-12T11:00:00Z')
  })

  it('uses a member name when provided', () => {
    const result = nextGroupNotifyAlerts({
      prefs: { logs: true, goals: false },
      cursor: {
        seeded: true,
        lastLogAt: '2026-12-12T10:00:00Z',
        hitGoals: [],
      },
      viewerUserId: 'me',
      logs: [{ user_id: 'them', created_at: '2026-12-12T11:00:00Z' }],
      nameForUser: (id) => (id === 'them' ? '@alex' : ''),
    })
    assert.deepEqual(result.alerts, ['@alex logged new activity.'])
  })

  it('respects disabled prefs', () => {
    const result = nextGroupNotifyAlerts({
      prefs: { logs: false, goals: false },
      cursor: {
        seeded: true,
        lastLogAt: '2026-12-12T10:00:00Z',
        hitGoals: [],
      },
      viewerUserId: 'me',
      logs: [{ user_id: 'them', created_at: '2026-12-12T12:00:00Z' }],
      goalHits: [{ id: 'push', name: 'Push-ups' }],
    })
    assert.deepEqual(result.alerts, [])
    assert.equal(result.cursor.lastLogAt, '2026-12-12T12:00:00Z')
  })
})
