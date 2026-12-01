import axios from 'axios'
import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import api from '../api.js'

function BookDetail() {
  const { id } = useParams()
  const [result, setResult] = useState({
    bookId: null,
    book: null,
    error: '',
  })

  useEffect(() => {
    const controller = new AbortController()
    let active = true

    api
      .get(`/books/${id}`, { signal: controller.signal })
      .then(({ data }) => {
        if (active) {
          setResult({ bookId: id, book: data, error: '' })
        }
      })
      .catch((requestError) => {
        if (active && !axios.isCancel(requestError)) {
          setResult({
            bookId: id,
            book: null,
            error:
              requestError.response?.status === 404
                ? 'This book could not be found.'
                : 'Unable to load this book. Please try again.',
          })
        }
      })

    return () => {
      active = false
      controller.abort()
    }
  }, [id])

  const isLoading = result.bookId !== id

  return (
    <main className="min-h-screen bg-slate-50 px-6 py-10">
      <div className="mx-auto max-w-3xl">
        <Link
          className="font-medium text-indigo-700 hover:text-indigo-900"
          to="/"
        >
          &larr; Back to catalog
        </Link>

        {isLoading && (
          <p className="py-16 text-center text-slate-600" role="status">
            Loading book...
          </p>
        )}

        {!isLoading && result.error && (
          <p className="mt-8 rounded-lg bg-red-50 p-4 text-red-800" role="alert">
            {result.error}
          </p>
        )}

        {!isLoading && result.book && (
          <article className="mt-8 rounded-2xl border border-slate-200 bg-white p-7 shadow-sm sm:p-10">
            <p className="text-sm font-semibold uppercase tracking-wide text-indigo-700">
              {result.book.genre?.name ?? 'Uncategorized'}
            </p>
            <h1 className="mt-3 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              {result.book.title}
            </h1>
            <p className="mt-3 text-lg text-slate-600">by {result.book.author}</p>

            <dl className="mt-8 grid gap-5 border-t border-slate-200 pt-6 sm:grid-cols-2">
              <div>
                <dt className="text-sm font-medium text-slate-500">ISBN</dt>
                <dd className="mt-1 text-slate-900">{result.book.isbn}</dd>
              </div>
              <div>
                <dt className="text-sm font-medium text-slate-500">
                  Published year
                </dt>
                <dd className="mt-1 text-slate-900">
                  {result.book.publishedYear ?? 'Not specified'}
                </dd>
              </div>
              <div>
                <dt className="text-sm font-medium text-slate-500">
                  Total copies
                </dt>
                <dd className="mt-1 text-slate-900">
                  {result.book.totalCopies}
                </dd>
              </div>
            </dl>
          </article>
        )}
      </div>
    </main>
  )
}

export default BookDetail
