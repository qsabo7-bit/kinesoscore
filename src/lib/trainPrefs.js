const PIN_KEY = 'ks.train.pinnedPlan'

export function getPinnedTrainPlan() {
  try {
    const raw = localStorage.getItem(PIN_KEY)
    if (!raw) return null
    const parsed = JSON.parse(raw)
    if (!parsed?.topicId || !parsed?.planName) return null
    return parsed
  } catch {
    return null
  }
}

export function setPinnedTrainPlan(topicId, planName) {
  try {
    if (!topicId || !planName) localStorage.removeItem(PIN_KEY)
    else localStorage.setItem(PIN_KEY, JSON.stringify({ topicId, planName }))
  } catch {
    // ignore
  }
}
