import { useCallback, useEffect, useMemo, useReducer, useRef, useState } from 'react'
import api, { getApiErrorMessage } from '../api.js'
import { getAccessToken } from '../auth.js'
import { ReadingListStateContext } from './ReadingListStateContext.js'

const STORAGE_KEY = 'library_reading_list'

function readingListReducer(state, action) {
  switch (action.type) {
    case 'ADD_BOOK':
      return state.some((book) => book.id === action.payload.id)
        ? state
        : [...state, action.payload]
    case 'REMOVE_BOOK':
      return state.filter((book) => book.id !== action.payload)
    case 'CLEAR_LIST':
      return []
    case 'REPLACE_LIST':
      return action.payload
    default:
      throw new Error(`Unknown reading list action: ${action.type}`)
  }
}

function loadReadingList() {
  const storedList = localStorage.getItem(STORAGE_KEY)
  if (!storedList) {
    return []
  }

  let parsedList
  try {
    parsedList = JSON.parse(storedList)
  } catch (error) {
    if (!(error instanceof SyntaxError)) {
      throw error
    }
    console.error('Invalid reading list data in localStorage; clearing it.', error)
    localStorage.removeItem(STORAGE_KEY)
    return []
  }

  if (!Array.isArray(parsedList)) {
    console.error('Reading list data in localStorage must be an array; clearing it.')
    localStorage.removeItem(STORAGE_KEY)
    return []
  }

  return parsedList
}

export function ReadingListProvider({ children }) {
  const [readingList, dispatch] = useReducer(
    readingListReducer,
    undefined,
    loadReadingList,
  )
  const [syncError, setSyncError] = useState('')
  const accountLoadStarted = useRef(false)

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(readingList))
  }, [readingList])

  const mergeGuestReadingList = useCallback(async () => {
    accountLoadStarted.current = true
    setSyncError('')
    try {
      const { data } = await api.post('/reading-list/merge', {
        bookIds: readingList.map((book) => book.id),
      })
      dispatch({ type: 'REPLACE_LIST', payload: data })
      return true
    } catch (error) {
      setSyncError(
        getApiErrorMessage(error, 'Unable to sync your reading list.'),
      )
      return false
    }
  }, [readingList])

  useEffect(() => {
    if (!getAccessToken() || accountLoadStarted.current) {
      return
    }
    void mergeGuestReadingList()
  }, [mergeGuestReadingList])

  const addBook = useCallback(async (book) => {
    setSyncError('')
    if (getAccessToken()) {
      try {
        const { data } = await api.post('/reading-list', { bookId: book.id })
        dispatch({ type: 'REPLACE_LIST', payload: data })
      } catch (error) {
        setSyncError(
          getApiErrorMessage(error, 'Unable to save this book to your account.'),
        )
      }
      return
    }
    dispatch({ type: 'ADD_BOOK', payload: book })
  }, [])
  const removeBook = useCallback(async (bookId) => {
    setSyncError('')
    if (getAccessToken()) {
      try {
        const { data } = await api.delete(`/reading-list/${bookId}`)
        dispatch({ type: 'REPLACE_LIST', payload: data })
      } catch (error) {
        setSyncError(
          getApiErrorMessage(error, 'Unable to remove this book from your account.'),
        )
      }
      return
    }
    dispatch({ type: 'REMOVE_BOOK', payload: bookId })
  }, [])
  const clearReadingList = useCallback(async () => {
    setSyncError('')
    if (getAccessToken()) {
      try {
        await api.delete('/reading-list')
      } catch (error) {
        setSyncError(
          getApiErrorMessage(error, 'Unable to clear your account reading list.'),
        )
        return
      }
    }
    dispatch({ type: 'CLEAR_LIST' })
  }, [])

  const value = useMemo(
    () => ({
      readingList,
      addBook,
      removeBook,
      clearReadingList,
      mergeGuestReadingList,
      syncError,
    }),
    [
      readingList,
      addBook,
      removeBook,
      clearReadingList,
      mergeGuestReadingList,
      syncError,
    ],
  )

  return (
    <ReadingListStateContext.Provider value={value}>
      {children}
    </ReadingListStateContext.Provider>
  )
}
