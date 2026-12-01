import { Link, Route, Routes } from 'react-router-dom'
import BookDetail from './pages/BookDetail.jsx'
import HomePage from './pages/HomePage.jsx'

function NotFound() {
  return (
    <main className="mx-auto max-w-4xl px-6 py-20 text-center">
      <h1 className="text-3xl font-bold text-slate-900">Page not found</h1>
      <Link
        className="mt-4 inline-block text-indigo-700 hover:text-indigo-900"
        to="/"
      >
        Return to the catalog
      </Link>
    </main>
  )
}

function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/books/:id" element={<BookDetail />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  )
}

export default App
