import { Link } from 'react-router-dom'
import useReadingList from '../context/useReadingList.js'

function Navbar() {
  const { readingList, syncError } = useReadingList()

  return (
    <>
      <nav
        aria-label="Main navigation"
        className="border-b border-slate-200 bg-white"
      >
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-6 py-4">
          <Link className="text-lg font-bold text-slate-900" to="/">
            Library
          </Link>
          <div className="flex flex-wrap items-center gap-4 text-sm font-medium">
            <Link className="text-slate-700 hover:text-indigo-700" to="/">
              Catalog
            </Link>
            <Link
              className="text-slate-700 hover:text-indigo-700"
              to="/space-booking"
            >
              Book a space
            </Link>
            <Link
              className="text-slate-700 hover:text-indigo-700"
              to="/reading-list"
            >
              Reading list ({readingList.length})
            </Link>
            <Link className="text-slate-700 hover:text-indigo-700" to="/login">
              Sign in
            </Link>
            <Link
              className="rounded-lg bg-indigo-700 px-3 py-2 text-white hover:bg-indigo-800"
              to="/register"
            >
              Register
            </Link>
          </div>
        </div>
      </nav>
      {syncError && (
        <p
          className="bg-red-50 px-6 py-3 text-center text-sm text-red-800"
          role="alert"
        >
          {syncError}
        </p>
      )}
    </>
  )
}

export default Navbar
