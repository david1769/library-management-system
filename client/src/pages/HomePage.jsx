import { useEffect, useState } from 'react'
import api from '../api.js'
import BookGrid from '../components/BookGrid.jsx'
import SearchBar from '../components/SearchBar.jsx'

function HomePage() {
  const [search, setSearch] = useState('')
  const [genreId, setGenreId] = useState('')
  const [sortBy, setSortBy] = useState('title')
  const [genres, setGenres] = useState([])
  const [genresLoading, setGenresLoading] = useState(true)
  const [genresError, setGenresError] = useState('')

  useEffect(() => {
    const controller = new AbortController()
    let active = true

    api
      .get('/genres', { signal: controller.signal })
      .then(({ data }) => {
        if (active) {
          setGenres(data)
        }
      })
      .catch(() => {
        if (active) {
          setGenresError('Unable to load genres.')
        }
      })
      .finally(() => {
        if (active) {
          setGenresLoading(false)
        }
      })

    return () => {
      active = false
      controller.abort()
    }
  }, [])

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-7xl flex-col gap-6 px-6 py-8 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-indigo-700">
              Library
            </p>
            <h1 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
              Book catalog
            </h1>
            <p className="mt-2 text-slate-600">
              Find your next read from the library collection.
            </p>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-6 py-8 sm:py-10">
        <div className="mb-8 grid gap-5 md:grid-cols-2 md:items-end lg:grid-cols-[minmax(0,1fr)_15rem_15rem]">
          <SearchBar onSearch={setSearch} />
          <div>
            <label
              className="mb-2 block text-sm font-medium text-slate-700"
              htmlFor="genre-filter"
            >
              Filter by genre
            </label>
            <select
              className="w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-slate-900 shadow-sm outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200"
              disabled={genresLoading}
              id="genre-filter"
              onChange={(event) => setGenreId(event.target.value)}
              value={genreId}
            >
              <option value="">All genres</option>
              {genres.map((genre) => (
                <option key={genre.id} value={genre.id}>
                  {genre.name}
                </option>
              ))}
            </select>
            {genresError && (
              <p className="mt-2 text-sm text-red-700" role="alert">
                {genresError}
              </p>
            )}
          </div>
          <div>
            <label
              className="mb-2 block text-sm font-medium text-slate-700"
              htmlFor="book-sort"
            >
              Sort by
            </label>
            <select
              className="w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-slate-900 shadow-sm outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200"
              id="book-sort"
              onChange={(event) => setSortBy(event.target.value)}
              value={sortBy}
            >
              <option value="title">Title</option>
              <option value="author">Author</option>
            </select>
          </div>
        </div>

        <BookGrid genreId={genreId} search={search} sortBy={sortBy} />
      </main>
    </div>
  )
}

export default HomePage
