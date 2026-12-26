import { useState } from 'react'
import type { SubmitEvent } from 'react'
import { searchBook } from './api'
import type { Book } from './types'

import './App.css'

// type User = {
//   name: string
//   age?: number
// }

// const Users: User[] = []

// function greet(user: User) {
//   alert(`Hello ${user.name}`)
// }

function App() {
  const [query, setQuery] = useState('')
  // const [user, setUser] = useState<User[]>([])
  const [books, setBooks] = useState<Book[]>([])

  async function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault()
    const result = await searchBook(query)
    setBooks(result)
  }
  return (
    <>
      <h3>Hello again</h3>
      <h4>It is my bookshelf</h4>

      <form onSubmit={handleSubmit}>
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          type="text"
          name=""
          id=""
        />
        <button type="submit">find</button>
      </form>
      <ul>
        {books.map((val) => (
          <li key={val.key}>{val.title}</li>
        ))}
      </ul>
    </>
  )
}

export default App
