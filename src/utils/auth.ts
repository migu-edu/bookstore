const LOGIN_KEY = 'bookstore_login'

export function setLogin(username: string): void {
  localStorage.setItem(LOGIN_KEY, username)
}

export function clearLogin(): void {
  localStorage.removeItem(LOGIN_KEY)
}

export function isLoggedIn(): boolean {
  return !!localStorage.getItem(LOGIN_KEY)
}

export function getLoginUsername(): string | null {
  return localStorage.getItem(LOGIN_KEY)
}
