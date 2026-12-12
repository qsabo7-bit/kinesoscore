/** Per-group UI prefs (notifications, pinned board). Local only. */

function key(groupId, suffix) {
  return `ks.groups.pref.${groupId}.${suffix}`
}

export function getGroupNotifyPrefs(groupId) {
  try {
    const raw = localStorage.getItem(key(groupId, 'notify'))
    if (!raw) return { logs: true, goals: true }
    const parsed = JSON.parse(raw)
    return {
      logs: parsed.logs !== false,
      goals: parsed.goals !== false,
    }
  } catch {
    return { logs: true, goals: true }
  }
}

export function setGroupNotifyPrefs(groupId, prefs) {
  try {
    localStorage.setItem(
      key(groupId, 'notify'),
      JSON.stringify({
        logs: prefs.logs !== false,
        goals: prefs.goals !== false,
      }),
    )
  } catch {
    // ignore
  }
}

export function getPinnedBoardId(groupId) {
  try {
    return localStorage.getItem(key(groupId, 'pinnedBoard')) || null
  } catch {
    return null
  }
}

export function setPinnedBoardId(groupId, boardId) {
  try {
    if (!boardId) localStorage.removeItem(key(groupId, 'pinnedBoard'))
    else localStorage.setItem(key(groupId, 'pinnedBoard'), boardId)
  } catch {
    // ignore
  }
}

export function getLastLogAmount(groupId, activityTypeId) {
  try {
    const raw = localStorage.getItem(key(groupId, `lastAmount.${activityTypeId}`))
    return raw || ''
  } catch {
    return ''
  }
}

export function setLastLogAmount(groupId, activityTypeId, amount) {
  try {
    localStorage.setItem(
      key(groupId, `lastAmount.${activityTypeId}`),
      String(amount),
    )
  } catch {
    // ignore
  }
}

export function markJoinOnboardingDone(groupId) {
  try {
    localStorage.setItem(key(groupId, 'onboarded'), '1')
  } catch {
    // ignore
  }
}

export function needsJoinOnboarding(groupId) {
  try {
    return localStorage.getItem(key(groupId, 'onboarded')) !== '1'
  } catch {
    return false
  }
}

const PENDING_GROUPS_PATH_KEY = 'ks.groups.pendingPath'

/** Stash a Groups URL so login/signup can return to it. */
export function stashPendingGroupsPath(path) {
  try {
    const next = String(path || '')
    if (!next.startsWith('/groups')) return
    sessionStorage.setItem(PENDING_GROUPS_PATH_KEY, next)
  } catch {
    // ignore
  }
}

/** Read and clear a stashed Groups URL. */
export function consumePendingGroupsPath() {
  try {
    const next = sessionStorage.getItem(PENDING_GROUPS_PATH_KEY)
    sessionStorage.removeItem(PENDING_GROUPS_PATH_KEY)
    if (next && next.startsWith('/groups')) return next
  } catch {
    // ignore
  }
  return null
}

export function getGroupNotifyCursor(groupId) {
  try {
    const raw = localStorage.getItem(key(groupId, 'notifyCursor'))
    if (!raw) return { seeded: false, lastLogAt: '', hitGoals: [] }
    const parsed = JSON.parse(raw)
    return {
      seeded: parsed.seeded === true,
      lastLogAt: String(parsed.lastLogAt || ''),
      hitGoals: Array.isArray(parsed.hitGoals)
        ? parsed.hitGoals.map(String)
        : [],
    }
  } catch {
    return { seeded: false, lastLogAt: '', hitGoals: [] }
  }
}

export function setGroupNotifyCursor(groupId, cursor) {
  try {
    localStorage.setItem(
      key(groupId, 'notifyCursor'),
      JSON.stringify({
        seeded: cursor?.seeded !== false,
        lastLogAt: String(cursor?.lastLogAt || ''),
        hitGoals: Array.isArray(cursor?.hitGoals)
          ? cursor.hitGoals.map(String)
          : [],
      }),
    )
  } catch {
    // ignore
  }
}

/**
 * In-app alerts for new logs / newly hit weekly goals.
 * First snapshot seeds the cursor and does not alert.
 *
 * @param {{
 *   prefs: { logs?: boolean, goals?: boolean },
 *   cursor: { seeded?: boolean, lastLogAt?: string, hitGoals?: string[] },
 *   viewerUserId: string,
 *   logs?: Array<{ user_id?: string, created_at?: string }>,
 *   goalHits?: Array<{ id: string, name: string }>,
 *   nameForUser?: (userId: string) => string,
 * }} input
 */
export function nextGroupNotifyAlerts({
  prefs,
  cursor,
  viewerUserId,
  logs = [],
  goalHits = [],
  nameForUser,
}) {
  const others = (logs || []).filter(
    (row) => row?.user_id && row.user_id !== viewerUserId,
  )
  const newestOther = others.reduce((max, row) => {
    const at = String(row.created_at || '')
    return at > max ? at : max
  }, '')
  const nextHits = (goalHits || []).map((g) => String(g.id))

  if (!cursor?.seeded) {
    return {
      alerts: [],
      cursor: {
        seeded: true,
        lastLogAt: newestOther,
        hitGoals: nextHits,
      },
    }
  }

  const alerts = []
  let lastLogAt = String(cursor.lastLogAt || '')
  if (prefs?.logs !== false) {
    const fresh = others.filter(
      (row) => String(row.created_at || '') > lastLogAt,
    )
    if (fresh.length === 1) {
      const named = nameForUser?.(fresh[0].user_id)
      alerts.push(
        named
          ? `${named} logged new activity.`
          : 'Someone logged new activity in this group.',
      )
    } else if (fresh.length > 1) {
      alerts.push(`${fresh.length} new activity logs in this group.`)
    }
  }
  if (newestOther > lastLogAt) lastLogAt = newestOther

  const knownHits = new Set((cursor.hitGoals || []).map(String))
  if (prefs?.goals !== false) {
    for (const goal of goalHits || []) {
      const id = String(goal.id)
      if (!id || knownHits.has(id)) continue
      alerts.push(`Weekly goal hit: ${goal.name}.`)
    }
  }

  return {
    alerts,
    cursor: {
      seeded: true,
      lastLogAt,
      hitGoals: nextHits,
    },
  }
}
