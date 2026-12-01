import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import api, { getApiErrorMessage } from '../api.js'
import { saveAccessToken } from '../auth.js'
import useReadingList from '../context/useReadingList.js'

function LoginPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const location = useLocation()
  const navigate = useNavigate()
  const { mergeGuestReadingList } = useReadingList()

  async function handleSubmit(event) {
    event.preventDefault()
    setError('')
    setSubmitting(true)

    try {
      const { data } = await api.post('/auth/login', { email, password })
      saveAccessToken(data.access_token)
      if (!(await mergeGuestReadingList())) {
        setError('Signed in, but your reading list could not be synced. Please try again.')
        return
      }
      navigate(location.state?.from?.pathname ?? '/', { replace: true })
    } catch (requestError) {
      setError(
        getApiErrorMessage(requestError, 'Unable to sign in. Please try again.'),
      )
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-50 px-6 py-12">
      <section className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
        <Link className="text-sm font-medium text-indigo-700" to="/">
          &larr; Back to catalog
        </Link>
        <h1 className="mt-6 text-3xl font-bold text-slate-900">Sign in</h1>
        <p className="mt-2 text-slate-600">
          Sign in to access your reading list.
        </p>

        <form className="mt-8 space-y-5" onSubmit={handleSubmit}>
          <div>
            <label
              className="mb-2 block text-sm font-medium text-slate-700"
              htmlFor="login-email"
            >
              Email
            </label>
            <input
              autoComplete="email"
              className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200"
              id="login-email"
              onChange={(event) => setEmail(event.target.value)}
              required
              type="email"
              value={email}
            />
          </div>
          <div>
            <label
              className="mb-2 block text-sm font-medium text-slate-700"
              htmlFor="login-password"
            >
              Password
            </label>
            <input
              autoComplete="current-password"
              className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200"
              id="login-password"
              minLength={8}
              onChange={(event) => setPassword(event.target.value)}
              required
              type="password"
              value={password}
            />
          </div>

          {error && (
            <p className="rounded-lg bg-red-50 p-3 text-sm text-red-800" role="alert">
              {error}
            </p>
          )}

          <button
            className="w-full rounded-lg bg-indigo-700 px-4 py-3 font-semibold text-white transition hover:bg-indigo-800 disabled:cursor-not-allowed disabled:opacity-60"
            disabled={submitting}
            type="submit"
          >
            {submitting ? 'Signing in...' : 'Sign in'}
          </button>
        </form>

        <p className="mt-6 text-sm text-slate-600">
          New to the library?{' '}
          <Link className="font-medium text-indigo-700" to="/register">
            Create an account
          </Link>
        </p>
      </section>
    </main>
  )
}

export default LoginPage
