const BOOKS_KEY = 'bookstore_books'

export type BookStatus = 'available' | 'borrowed'

export interface Book {
  id: string
  title: string
  description: string
  imageUrl?: string
  status?: BookStatus
  borrowedBy?: string
  borrowedAt?: string
}

function safeParse<T>(json: string, fallback: T): T {
  try {
    return JSON.parse(json) as T
  } catch {
    return fallback
  }
}

function normalizeBook(book: Book): Book {
  if (!book.status) book.status = 'available'
  return book
}

export function getBooks(): Book[] {
  const raw = localStorage.getItem(BOOKS_KEY)
  if (!raw) return []
  const list = safeParse<Book[]>(raw, [])
  if (!Array.isArray(list)) return []
  return list.map(normalizeBook)
}

export function addBook(book: Omit<Book, 'id' | 'status'>): Book {
  const list = getBooks()
  const newBook: Book = {
    ...book,
    status: 'available',
    id: crypto.randomUUID?.() ?? `book-${Date.now()}-${Math.random().toString(36).slice(2)}`,
  }
  list.push(newBook)
  localStorage.setItem(BOOKS_KEY, JSON.stringify(list))
  return newBook
}

export function borrowBook(bookId: string, username: string): boolean {
  const list = getBooks()
  const book = list.find((b) => b.id === bookId)
  if (!book || book.status === 'borrowed') return false
  book.status = 'borrowed'
  book.borrowedBy = username
  book.borrowedAt = new Date().toISOString()
  localStorage.setItem(BOOKS_KEY, JSON.stringify(list))
  return true
}

export function returnBook(bookId: string): boolean {
  const list = getBooks()
  const book = list.find((b) => b.id === bookId)
  if (!book) return false
  book.status = 'available'
  book.borrowedBy = undefined
  book.borrowedAt = undefined
  localStorage.setItem(BOOKS_KEY, JSON.stringify(list))
  return true
}

export function getBooksBorrowedBy(username: string): Book[] {
  return getBooks().filter((b) => b.borrowedBy === username)
}
