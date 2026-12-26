import type { Book } from './types'

type SearchResponse = {
  docs: Book[]
}

export async function searchBook(query: string): Promise<Book[]> {
  const params = new URLSearchParams({
    q: query,
    limit: '20',
    fields: 'key,title,author_name,cover_i,first_publish_year',
  })
  const response = await fetch(`https://openlibrary.org/search.json?${params}`)
  if (!response.ok) {
    throw new Error(`Ошибка сервера ${response.status}`)
  }
  const data: SearchResponse = await response.json()
  return data.docs
}
