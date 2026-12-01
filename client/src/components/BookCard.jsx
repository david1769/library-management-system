import { Link } from 'react-router-dom'

function BookCard({ book }) {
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
