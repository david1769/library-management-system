import { Link, Route, Routes } from 'react-router-dom'
import Navbar from './components/Navbar.jsx'
import ProtectedRoute from './components/ProtectedRoute.jsx'
import BookDetail from './pages/BookDetail.jsx'
import HomePage from './pages/HomePage.jsx'
import LoginPage from './pages/LoginPage.jsx'
import ReadingList from './pages/ReadingList.jsx'
import RegisterPage from './pages/RegisterPage.jsx'
import SpaceBookingPage from './pages/SpaceBookingPage.jsx'
import { ReadingListProvider } from './context/ReadingListContext.jsx'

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
    <ReadingListProvider>
      <Navbar />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/books/:id" element={<BookDetail />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/space-booking" element={<SpaceBookingPage />} />
        <Route
          path="/reading-list"
          element={
            <ProtectedRoute>
              <ReadingList />
            </ProtectedRoute>
          }
        />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </ReadingListProvider>
  )
}

export default App
