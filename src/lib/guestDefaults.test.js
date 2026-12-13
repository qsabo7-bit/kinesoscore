import assert from 'node:assert/strict'
import { describe, it } from 'node:test'
import { mergeGuestDefaultsInto } from './guestDefaults.js'

describe('mergeGuestDefaultsInto', () => {
  it('copies non-empty guest fields over loaded defaults', () => {
    const merged = mergeGuestDefaultsInto(
      { age: '30', bodyweight: '180', lift: 'bench', liftWeight: '' },
      { age: '41', bodyweight: '', liftWeight: '225', unknown: 'x' },
    )
    assert.equal(merged.age, '41')
    assert.equal(merged.bodyweight, '180')
    assert.equal(merged.liftWeight, '225')
    assert.equal(merged.unknown, undefined)
  })

  it('ignores empty guest overlays', () => {
    const merged = mergeGuestDefaultsInto({ age: '20' }, { age: '' })
    assert.equal(merged.age, '20')
  })
})
