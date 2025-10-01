const BASE = import.meta.env.VITE_API_BASE || 'http://localhost:4000'

type Opts = RequestInit & { token?: string | null }

export async function apiFetch<T = unknown>(path: string, opts: Opts = {}): Promise<T> {
  const { token, headers, ...rest } = opts

  const res = await fetch(`${BASE}${path}`, {
    ...rest,
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...(headers || {}),
    },
  })

  // 204: sem body
  if (res.status === 204) return undefined as T

  let data: any
  try {
    data = await res.json()
  } catch {
    throw new Error(`Erro HTTP ${res.status}`)
  }

  if (!res.ok) {
    const msg = typeof data?.message === 'string' ? data.message : `Erro HTTP ${res.status}`
    throw new Error(msg)
  }

  return data as T
}
