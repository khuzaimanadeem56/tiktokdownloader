import { createContext, useContext } from 'react'

const SeoContext = createContext(null)

export function SeoProvider({ onCollect = null, children }) {
  return <SeoContext.Provider value={onCollect}>{children}</SeoContext.Provider>
}

// eslint-disable-next-line react-refresh/only-export-components
export function useSeoRecorder() {
  return useContext(SeoContext)
}
