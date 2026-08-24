const API_BASE_URL = 'https://sozluk.gov.tr'
const MAX_KEYWORD_LENGTH = 100

export function normalizeKeyword(keyword) {
  if (typeof keyword !== 'string') {
    return ''
  }

  return keyword.trim().slice(0, MAX_KEYWORD_LENGTH)
}

async function getJson(path) {
  const response = await fetch(`${API_BASE_URL}${path}`)

  if (!response.ok) {
    throw new Error(`Request to ${path} failed with status ${response.status}`)
  }

  return response.json()
}

export function fetchHomeContent() {
  return getJson('/icerik')
}

export async function fetchKeywordDetail(keyword) {
  const term = normalizeKeyword(keyword)

  if (!term) {
    return null
  }

  const data = await getJson(`/gts?ara=${encodeURIComponent(term)}`)

  return Array.isArray(data) ? data[0] : null
}
