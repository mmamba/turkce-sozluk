const BASE_URL = 'https://sozluk.gov.tr'

export async function fetchJson(path) {
  const response = await fetch(`${BASE_URL}${path}`)
  return response.json()
}

export function getHomeContent() {
  return fetchJson('/icerik')
}

export async function searchKeyword(keyword) {
  const data = await fetchJson(`/gts?ara=${keyword}`)
  return data[0]
}
