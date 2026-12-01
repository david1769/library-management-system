import { useContext } from 'react'
import { ReadingListStateContext } from './ReadingListStateContext.js'

function useReadingList() {
  const context = useContext(ReadingListStateContext)
  if (!context) {
    throw new Error('useReadingList must be used within ReadingListProvider')
  }
  return context
}

export default useReadingList
