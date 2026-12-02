import { normalize, venues } from '../data/catalog'
import { isHoneypotEventId } from '../data/traps'

const GATEWAY = 'https://api-gateway-k909.onrender.com'

export class BlockedError extends Error {
  constructor(message = 'Session revoked.') {
    super(message)
    this.name = 'BlockedError'
    this.status = 403
  }
}

async function readJson(res) {
  try {
    return await res.json()
  } catch {
    return null
  }
}

function throwIfBlocked(res, data) {
  if (res.status !== 403) return
  const message = typeof data?.message === 'string' ? data.message : 'Session revoked.'
  throw new BlockedError(message)
}

function authHeaders(token) {
  return { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` }
}


export async function loadEvents() {
  const controller = new AbortController()
  const timer = setTimeout(() => controller.abort(), 8000)
  try {
    const res = await fetch(`${GATEWAY}/events`, { signal: controller.signal })
    const data = await readJson(res)
    if (res.status === 403) return null
    if (!res.ok) return null
    if (!Array.isArray(data) || data.length === 0) return null

    let list = data
      .filter((event) => !isHoneypotEventId(event?.id))
      .map((event) => normalize(event, venues))
    if (list.some((event) => event.ticket_types.length === 0)) {
      const detailed = await Promise.all(
        list.map(async (event) => {
          if (event.ticket_types.length || isHoneypotEventId(event.id)) return event
          const full = await fetchEvent(event.id)
          return full ? normalize({ ...event, ...full }, venues) : event
        }),
      )
      list = detailed
    }
    return list
  } catch {
    return null
  } finally {
    clearTimeout(timer)
  }
}

export async function fetchEvent(id) {
  const controller = new AbortController()
  const timer = setTimeout(() => controller.abort(), 8000)
  try {
    const res = await fetch(`${GATEWAY}/events/${id}`, { signal: controller.signal })
    const data = await readJson(res)
    throwIfBlocked(res, data)
    if (!res.ok) return null
    if (!data || typeof data !== 'object') return null
    return data
  } catch (error) {
    if (error instanceof BlockedError) throw error
    return null
  } finally {
    clearTimeout(timer)
  }
}


function timeout(ms) {
  return new Promise((_, reject) => {
    setTimeout(() => {
      const error = new Error('offline')
      error.status = 0
      reject(error)
    }, ms)
  })
}

export async function signup(body) {
  const controller = new AbortController()
  const timer = setTimeout(() => controller.abort(), 8000)
  let res
  try {
    res = await Promise.race([
      fetch(`${GATEWAY}/auth/signup`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
        signal: controller.signal,
      }),
      timeout(8000),
    ])
  } catch {
    const error = new Error('offline')
    error.status = 0
    throw error
  } finally {
    clearTimeout(timer)
  }

  const data = await readJson(res)

  if (res.status === 409) {
    const detail = typeof data?.detail === 'string' ? data.detail : 'Email already in use'
    const error = new Error(detail)
    error.status = 409
    throw error
  }

  if (res.status === 422) {
    const error = new Error('Check the name, email, and password.')
    error.status = 422
    throw error
  }

  if (!res.ok || !data) {
    const error = new Error('offline')
    error.status = res.status
    throw error
  }

  return data
}

export async function login(body) {
  let res
  try {
    res = await Promise.race([
      fetch(`${GATEWAY}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      }),
      timeout(8000),
    ])
  } catch {
    const error = new Error('offline')
    error.status = 0
    throw error
  }

  const data = await readJson(res)

  if (res.status === 401) {
    const error = new Error('Wrong email or password.')
    error.status = 401
    throw error
  }

  if (!res.ok || !data) {
    const error = new Error('Could not sign in.')
    error.status = res?.status ?? 0
    throw error
  }

  return data
}


export async function getMe(token) {
  try {
    const res = await fetch(`${GATEWAY}/users/me`, { headers: authHeaders(token) })
    if (!res.ok) return null
    return readJson(res)
  } catch {
    return null
  }
}

export async function updateMe(token, body) {
  const res = await fetch(`${GATEWAY}/users/me`, {
    method: 'PATCH',
    headers: authHeaders(token),
    body: JSON.stringify(body),
  })
  const data = await readJson(res)
  if (!res.ok) {
    const error = new Error(data?.detail || 'Update failed.')
    error.status = res.status
    throw error
  }
  return data
}

export async function getMyOrders(token) {
  try {
    const res = await fetch(`${GATEWAY}/users/me/orders`, { headers: authHeaders(token) })
    if (!res.ok) return []
    return (await readJson(res)) || []
  } catch {
    return []
  }
}

export async function getMyTickets(token) {
  try {
    const res = await fetch(`${GATEWAY}/users/me/tickets`, { headers: authHeaders(token) })
    if (!res.ok) return []
    return (await readJson(res)) || []
  } catch {
    return []
  }
}


export async function saveBilling(token, body) {
  const res = await fetch(`${GATEWAY}/users/me/billing`, {
    method: 'POST',
    headers: authHeaders(token),
    body: JSON.stringify(body),
  })
  if (!res.ok) {
    const data = await readJson(res)
    const error = new Error(data?.detail || 'Could not save billing info.')
    error.status = res.status
    throw error
  }
  return readJson(res)
}

export async function getHouseholdLimit(token, eventId) {
  try {
    const res = await fetch(`${GATEWAY}/users/me/household-limit?event_id=${eventId}`, {
      headers: authHeaders(token),
    })
    if (!res.ok) return null
    return readJson(res)
  } catch {
    return null
  }
}


export async function createOrder(token, body) {
  const res = await fetch(`${GATEWAY}/orders`, {
    method: 'POST',
    headers: authHeaders(token),
    body: JSON.stringify(body),
  })
  const data = await readJson(res)
  if (!res.ok) {
    const error = new Error(data?.error || 'Could not create order.')
    error.status = res.status
    throw error
  }
  return data
}

export async function payOrder(token, orderId) {
  const res = await fetch(`${GATEWAY}/orders/${orderId}/pay`, {
    method: 'POST',
    headers: authHeaders(token),
  })
  const data = await readJson(res)
  if (!res.ok) {
    const error = new Error(data?.error || 'Payment failed.')
    error.status = res.status
    throw error
  }
  return data
}


export async function joinQueue(token, eventId) {
  const res = await fetch(`${GATEWAY}/events/${eventId}/queue/join`, {
    method: 'POST',
    headers: authHeaders(token),
  })
  const data = await readJson(res)
  if (!res.ok) {
    const error = new Error(data?.error || 'Could not join queue.')
    error.status = res.status
    throw error
  }
  return data
}

export async function getQueueStatus(token, eventId) {
  const res = await fetch(`${GATEWAY}/events/${eventId}/queue/status`, {
    headers: authHeaders(token),
  })
  const data = await readJson(res)
  if (res.status === 429) {
    const error = new Error('Polling too fast.')
    error.status = 429
    throw error
  }
  if (!res.ok) {
    const error = new Error(data?.error || 'Could not get queue status.')
    error.status = res.status
    throw error
  }
  return data
}

export async function getTrust(token) {
  try {
    const res = await fetch(`${GATEWAY}/trust/me`, { headers: authHeaders(token) })
    if (!res.ok) return null
    return readJson(res)
  } catch {
    return null
  }
}

export async function sendCode(token, phone) {
  const res = await fetch(`${GATEWAY}/trust/send`, {
    method: 'POST',
    headers: authHeaders(token),
    body: JSON.stringify({ phone }),
  })
  const data = await readJson(res)
  if (!res.ok) {
    const error = new Error(data?.detail || 'Could not send code.')
    error.status = res.status
    throw error
  }
  return data
}

export async function confirmCode(token, code) {
  const res = await fetch(`${GATEWAY}/trust/confirm`, {
    method: 'POST',
    headers: authHeaders(token),
    body: JSON.stringify({ code }),
  })
  const data = await readJson(res)
  if (!res.ok) {
    const error = new Error(data?.detail || 'Wrong code.')
    error.status = res.status
    throw error
  }
  return data
}
