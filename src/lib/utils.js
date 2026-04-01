// export function cn(...x) {
//   return x.filter(Boolean).join(' ')
// }


// utils.js
// Premium utility functions for your AI-Powered E-Commerce Platform
// Clean, scalable, production-ready utilities

// Tailwind class merge helper --------------------------------------------------
export function cn(...classes) {
  return classes.filter(Boolean).join(' ')
}

// Generate unique IDs ----------------------------------------------------------
export function uid(prefix = "id") {
  return `${prefix}-${Math.random().toString(36).slice(2, 10)}`
}

// Currency formatter -----------------------------------------------------------
export function formatCurrency(amount, currency = "USD") {
  try {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency,
      minimumFractionDigits: 0,
    }).format(amount)
  } catch {
    return `$${amount}`
  }
}

// Debounce (for search bars, inputs) ------------------------------------------
export function debounce(fn, delay = 400) {
  let timer
  return (...args) => {
    clearTimeout(timer)
    timer = setTimeout(() => fn(...args), delay)
  }
}

// Throttle (for scroll, resize) ------------------------------------------------
export function throttle(fn, limit = 300) {
  let inThrottle
  return (...args) => {
    if (!inThrottle) {
      fn(...args)
      inThrottle = true
      setTimeout(() => (inThrottle = false), limit)
    }
  }
}

// Capitalize text --------------------------------------------------------------
export function cap(text = "") {
  return text.charAt(0).toUpperCase() + text.slice(1)
}

// Fetch wrapper with auto-JSON + error handling -------------------------------
export async function api(url, options = {}) {
  try {
    const res = await fetch(url, options)
    if (!res.ok) throw new Error(`API Error: ${res.status}`)
    return await res.json()
  } catch (err) {
    console.error("API_ERROR", err)
    return { error: true, message: err.message }
  }
}

// Storage helpers --------------------------------------------------------------
export const storage = {
  set(key, value) {
    localStorage.setItem(key, JSON.stringify(value))
  },
  get(key) {
    const v = localStorage.getItem(key)
    try {
      return JSON.parse(v)
    } catch {
      return v
    }
  },
  remove(key) {
    localStorage.removeItem(key)
  },
}

// Random placeholder image -----------------------------------------------------
export function placeholderImg(width = 600, height = 400) {
  return `https://picsum.photos/${width}/${height}?random=${Math.random()}`
}
