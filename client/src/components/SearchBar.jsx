import { useEffect, useState } from 'react'

function SearchBar({ onSearch }) {
  const [value, setValue] = useState('')

  useEffect(() => {
    const timeoutId = setTimeout(() => {
      onSearch(value.trim())
    }, 350)

    return () => clearTimeout(timeoutId)
  }, [onSearch, value])

  return (
    <div className="w-full">
      <label
        className="mb-2 block text-sm font-medium text-slate-700"
        htmlFor="book-search"
      >
        Search books
      </label>
      <input
        className="w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-slate-900 shadow-sm outline-none transition placeholder:text-slate-400 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200"
        id="book-search"
        onChange={(event) => setValue(event.target.value)}
        placeholder="Search by title or author"
        type="search"
        value={value}
      />
    </div>
  )
}

export default SearchBar
