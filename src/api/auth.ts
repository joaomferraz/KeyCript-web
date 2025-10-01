import { apiFetch } from './http'

export async function register(dto: { username: string; password: string }) {
  return apiFetch<{ message: string }>('/auth/register', {
    method: 'POST',
    body: JSON.stringify(dto),
  })
}

export async function login(dto: { username: string; password: string }) {
  return apiFetch<{ token: string }>('/auth/login', {
    method: 'POST',
    body: JSON.stringify(dto),
  })
}
