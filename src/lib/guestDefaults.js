export const GUEST_DEFAULTS_STORAGE_KEY = 'ks.guest.defaults'

function canUseSession() {
  try {
    return typeof sessionStorage !== 'undefined'
  } catch {
    return false
  }
}

function normalizeStored(raw) {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return {}
  const next = {}
  for (const [key, value] of Object.entries(raw)) {
    if (typeof key !== 'string' || !key) continue
    if (value == null) continue
    next[key] = String(value)
  }
  return next
}

/** Guest calculator fields for this browser tab (not written to a profile). */
export function readGuestDefaults() {
  if (!canUseSession()) return {}
  try {
    const raw = sessionStorage.getItem(GUEST_DEFAULTS_STORAGE_KEY)
    if (!raw) return {}
    return normalizeStored(JSON.parse(raw))
  } catch {
    return {}
  }
}

export function writeGuestDefault(key, value) {
  if (!key || !canUseSession()) return
  try {
    const current = readGuestDefaults()
    current[key] = value == null ? '' : String(value)
    sessionStorage.setItem(GUEST_DEFAULTS_STORAGE_KEY, JSON.stringify(current))
  } catch {
    // sessionStorage may be unavailable
  }
}

export function clearGuestDefaults() {
  if (!canUseSession()) return
  try {
    sessionStorage.removeItem(GUEST_DEFAULTS_STORAGE_KEY)
  } catch {
    // ignore
  }
}

/**
 * Overlay non-empty guest fields onto signed-in defaults.
 * Guest values win so a pre-login calculator session is not thrown away.
 * Keys that do not already exist on `defaults` are ignored.
 */
export function mergeGuestDefaultsInto(defaults, guest = readGuestDefaults()) {
  const base = defaults && typeof defaults === 'object' ? { ...defaults } : {}
  const overlay = normalizeStored(guest)
  for (const [key, value] of Object.entries(overlay)) {
    if (value === '') continue
    if (!(key in base)) continue
    base[key] = value
  }
  return base
}
