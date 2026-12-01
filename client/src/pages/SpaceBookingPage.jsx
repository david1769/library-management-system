import { useState } from 'react'

const spaces = ['Study Room A', 'Study Room B', 'Group Study Room']

function SpaceBookingPage() {
  const [form, setForm] = useState({
    space: '',
    date: '',
    startTime: '',
    endTime: '',
  })
  const [preview, setPreview] = useState('')

  function handleChange(event) {
    const { name, value } = event.target
    setForm((currentForm) => ({ ...currentForm, [name]: value }))
    setPreview('')
  }

  function handleSubmit(event) {
    event.preventDefault()
    setPreview(
      `${form.space} on ${form.date}, ${form.startTime}–${form.endTime}. This is a preview; no booking has been submitted.`,
    )
  }

  return (
    <main className="min-h-screen bg-slate-50 px-6 py-10">
      <section className="mx-auto max-w-xl rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
        <h1 className="text-3xl font-bold text-slate-900">Book a study space</h1>
        <p className="mt-2 text-slate-600">
          Choose a space and a time for your visit.
        </p>

        <form className="mt-8 space-y-5" onSubmit={handleSubmit}>
          <div>
            <label
              className="mb-2 block text-sm font-medium text-slate-700"
              htmlFor="space"
            >
              Space
            </label>
            <select
              className="w-full rounded-lg border border-slate-300 bg-white px-4 py-3 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200"
              id="space"
              name="space"
              onChange={handleChange}
              required
              value={form.space}
            >
              <option value="">Select a space</option>
              {spaces.map((space) => (
                <option key={space} value={space}>
                  {space}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              className="mb-2 block text-sm font-medium text-slate-700"
              htmlFor="booking-date"
            >
              Date
            </label>
            <input
              className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200"
              id="booking-date"
              name="date"
              onChange={handleChange}
              required
              type="date"
              value={form.date}
            />
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label
                className="mb-2 block text-sm font-medium text-slate-700"
                htmlFor="start-time"
              >
                Start time
              </label>
              <input
                className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200"
                id="start-time"
                name="startTime"
                onChange={handleChange}
                required
                type="time"
                value={form.startTime}
              />
            </div>
            <div>
              <label
                className="mb-2 block text-sm font-medium text-slate-700"
                htmlFor="end-time"
              >
                End time
              </label>
              <input
                className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200"
                id="end-time"
                name="endTime"
                onChange={handleChange}
                required
                type="time"
                value={form.endTime}
              />
            </div>
          </div>

          <button
            className="w-full rounded-lg bg-indigo-700 px-4 py-3 font-semibold text-white hover:bg-indigo-800"
            type="submit"
          >
            Preview request
          </button>
        </form>

        {preview && (
          <p
            className="mt-5 rounded-lg bg-indigo-50 p-4 text-sm text-indigo-900"
            role="status"
          >
            {preview}
          </p>
        )}
      </section>
    </main>
  )
}

export default SpaceBookingPage
