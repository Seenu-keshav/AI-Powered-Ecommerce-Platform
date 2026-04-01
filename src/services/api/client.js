import { API } from '../../config/api.js'

// Default timeout for API requests (ms)
const DEFAULT_TIMEOUT = 10000

// Helper to add query params to URL
function buildUrl(url, params = {}) {
  const query = new URLSearchParams(params).toString()
  return query ? `${url}?${query}` : url
}

/**
 * Unified API helper
 * @param {string} service - Key from API config
 * @param {string} path - Endpoint path
 * @param {object} options - fetch options
 */
export async function api(service, path, options = {}) {
  const base = API[service]
  if (!base) throw new Error(`Service "${service}" not found in API config`)

  const {
    method = 'GET',
    headers = {},
    body,
    params,
    auth = true,       // attach auth token
    timeout = DEFAULT_TIMEOUT,
    retries = 1,       // number of retries
  } = options

  const url = buildUrl(`${base}${path}`, params)

  const reqHeaders = {
    'Content-Type': 'application/json',
    ...headers,
  }

  if (auth) {
    const token = localStorage.getItem('token')
    if (token) reqHeaders['Authorization'] = `Bearer ${token}`
  }

  const controller = new AbortController()
  const id = setTimeout(() => controller.abort(), timeout)

  const fetchOptions = {
    method,
    headers: reqHeaders,
    signal: controller.signal,
  }

  if (body) {
    fetchOptions.body = typeof body === 'string' ? body : JSON.stringify(body)
  }

  let attempt = 0
  while (attempt <= retries) {
    try {
      const res = await fetch(url, fetchOptions)
      clearTimeout(id)

      const contentType = res.headers.get('content-type') || ''

      if (!res.ok) {
        const errorData = contentType.includes('application/json') ? await res.json() : await res.text()
        throw new Error(errorData?.message || errorData || `HTTP error ${res.status}`)
      }

      // Return JSON if available, otherwise text
      if (contentType.includes('application/json')) return res.json()
      return res.text()
    } catch (err) {
      attempt++
      if (attempt > retries) throw err
    }
  }
}
