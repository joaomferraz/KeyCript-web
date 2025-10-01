import { apiFetch } from './http'
import type { Credential } from '../types'

export async function list(token: string) {
  return apiFetch<Credential[]>('/credentials', { token })
}

export async function create(token: string, dto: Omit<Credential, '_id' | 'userId'>) {
  return apiFetch<Credential>('/credentials', {
    method: 'POST',
    token,
    body: JSON.stringify(dto),
  })
}

export async function update(
  token: string,
  id: string,
  dto: Partial<Omit<Credential, '_id' | 'userId'>>
) {
  return apiFetch<Credential>(`/credentials/${id}`, {
    method: 'PUT',
    token,
    body: JSON.stringify(dto),
  })
}

export async function remove(token: string, id: string) {
  return apiFetch<void>(`/credentials/${id}`, { method: 'DELETE', token })
}
