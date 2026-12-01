import { AUTH_TOKEN_KEY } from './api.js'

export function getAccessToken() {
  return localStorage.getItem(AUTH_TOKEN_KEY)
}

export function saveAccessToken(token) {
  if (!token) {
    throw new Error('The authentication response did not include an access token.')
  }
  localStorage.setItem(AUTH_TOKEN_KEY, token)
}
