import { Link } from 'react-router-dom'
import BookCard from '../components/BookCard.jsx'
import useReadingList from '../context/useReadingList.js'

function ReadingList() {
  const { readingList, clearReadingList } = useReadingList()

  return (
    <main className="min-h-screen bg-slate-50 px-6 py-10">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <Link
              className="text-sm font-medium text-indigo-700 hover:text-indigo-900"
              to="/"
            >
              &larr; Back to catalog
            </Link>
            <h1 className="mt-4 text-3xl font-bold text-slate-900">
              Your reading list
            </h1>
          </div>
          {readingList.length > 0 && (
            <button
              className="rounded-lg border border-slate-300 bg-white px-4 py-2 font-medium text-slate-700 hover:bg-slate-100"
              onClick={clearReadingList}
              type="button"
            >
              Clear list
            </button>
          )}
        </div>

        {readingList.length === 0 ? (
          <p className="mt-8 rounded-lg border border-dashed border-slate-300 p-10 text-center text-slate-600">
            Your reading list is empty. Add books from the catalog to save them
            here.
          </p>
        ) : (
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {readingList.map((book) => (
              <BookCard book={book} key={book.id} />
            ))}
          </div>
        )}
      </div>
    </main>
  )
}

export default ReadingList
