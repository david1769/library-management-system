import { Link } from 'react-router-dom'
import useReadingList from '../context/useReadingList.js'

function BookCard({ book }) {
  const { readingList, addBook, removeBook } = useReadingList()
  const isSaved = readingList.some((savedBook) => savedBook.id === book.id)

  return (
    <article className="flex h-full flex-col rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
      <p className="text-sm font-medium uppercase tracking-wide text-indigo-700">
        {book.genre?.name ?? 'Uncategorized'}
      </p>
      <h2 className="mt-3 text-xl font-semibold text-slate-900">
        {book.title}
      </h2>
      <p className="mt-1 text-slate-600">by {book.author}</p>
      <p className="mt-4 text-sm text-slate-500">
        {book.totalCopies} {book.totalCopies === 1 ? 'copy' : 'copies'} available
      </p>
      <button
        className="mt-5 self-start rounded-lg border border-indigo-200 px-3 py-2 text-sm font-medium text-indigo-700 hover:bg-indigo-50"
        onClick={() =>
          isSaved ? removeBook(book.id) : addBook(book)
        }
        type="button"
      >
        {isSaved ? 'Remove from reading list' : 'Add to reading list'}
      </button>
      <Link
        className="mt-auto pt-5 font-medium text-indigo-700 hover:text-indigo-900"
        to={`/books/${book.id}`}
      >
        View details
        <span aria-hidden="true"> &rarr;</span>
      </Link>
    </article>
  )
}

export default BookCard
