import axios from 'axios'
import { useEffect, useState } from 'react'
import api from '../api.js'
import BookCard from './BookCard.jsx'

function BookGridSkeleton() {
  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3" role="status">
      <span className="sr-only">Loading books...</span>
      <div aria-hidden="true" className="contents">
        {Array.from({ length: 6 }, (_, index) => (
          <div
            className="animate-pulse rounded-xl border border-slate-200 bg-white p-5 shadow-sm"
            key={index}
          >
            <div className="h-3 w-24 rounded bg-slate-200" />
            <div className="mt-5 h-6 w-3/4 rounded bg-slate-200" />
            <div className="mt-3 h-4 w-1/2 rounded bg-slate-200" />
            <div className="mt-8 h-4 w-28 rounded bg-slate-200" />
            <div className="mt-7 h-4 w-24 rounded bg-slate-200" />
          </div>
        ))}
      </div>
    </div>
  )
}

function BookGrid({ genreId, search, sortBy }) {
  const [result, setResult] = useState({
    requestKey: null,
    books: [],
    error: '',
  })
  const requestKey = JSON.stringify([genreId, search])

  useEffect(() => {
    const controller = new AbortController()
    let active = true
    const params = {}

    if (genreId) {
      params.genreId = genreId
    }
    if (search.trim()) {
      params.search = search.trim()
    }

    api
      .get('/books', { params, signal: controller.signal })
      .then(({ data }) => {
        if (active) {
          setResult({ requestKey, books: data, error: '' })
        }
      })
      .catch((requestError) => {
        if (active && !axios.isCancel(requestError)) {
          setResult({
            requestKey,
            books: [],
            error: 'Unable to load books. Please try again.',
          })
        }
      })

    return () => {
      active = false
      controller.abort()
    }
  }, [genreId, requestKey, search])

  if (result.requestKey !== requestKey) {
    return <BookGridSkeleton />
  }

  if (result.error) {
    return (
      <p className="rounded-lg bg-red-50 p-4 text-red-800" role="alert">
        {result.error}
      </p>
    )
  }

  if (result.books.length === 0) {
    return (
      <p className="rounded-lg border border-dashed border-slate-300 p-10 text-center text-slate-600">
        No books found. Try changing your search or genre filter.
      </p>
    )
  }

  const sortedBooks = [...result.books].sort((firstBook, secondBook) => {
    const firstValue = sortBy === 'author' ? firstBook.author : firstBook.title
    const secondValue = sortBy === 'author' ? secondBook.author : secondBook.title

    return firstValue.localeCompare(secondValue, undefined, {
      sensitivity: 'base',
    })
  })

  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {sortedBooks.map((book) => (
        <BookCard key={book.id} book={book} />
      ))}
    </div>
  )
}

export default BookGrid
