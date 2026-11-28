import { useSyncExternalStore } from 'react'
import { BrowserRouter } from 'react-router-dom'
import { Toaster } from 'react-hot-toast'
import AppRoutes from './routes/AppRoutes'
import ScrollToTop from './components/ScrollToTop'
import { ThemeProvider, useTheme } from './context/ThemeContext'
import { SeoProvider } from './context/SeoContext'

const emptySubscribe = () => () => {}

function ClientToaster() {
  const { darkMode } = useTheme()
  const isClient = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false,
  )

  if (!isClient) return null

  return (
    <Toaster
      position="top-right"
      toastOptions={{
        duration: 4500,
        style: darkMode
          ? {
              background: 'rgba(18, 18, 22, 0.96)',
              color: '#f4f4f5',
              border: '1px solid rgba(255, 255, 255, 0.1)',
              borderRadius: '0.875rem',
              padding: '12px 16px',
              fontSize: '0.875rem',
              lineHeight: '1.45',
              maxWidth: '400px',
              wordBreak: 'break-word',
              backdropFilter: 'blur(16px)',
              boxShadow: '0 20px 35px -10px rgba(0, 0, 0, 0.75)',
            }
          : {
              background: 'rgba(255, 255, 255, 0.96)',
              color: '#18181b',
              border: '1px solid rgba(228, 228, 231, 0.9)',
              borderRadius: '0.875rem',
              padding: '12px 16px',
              fontSize: '0.875rem',
              lineHeight: '1.45',
              maxWidth: '400px',
              wordBreak: 'break-word',
              backdropFilter: 'blur(16px)',
              boxShadow: '0 16px 35px -12px rgba(24, 24, 27, 0.16)',
            },
        success: {
          iconTheme: {
            primary: darkMode ? '#00F2EA' : '#0d9488',
            secondary: darkMode ? '#09090B' : '#ffffff',
          },
        },
        error: {
          iconTheme: {
            primary: '#FF0050',
            secondary: darkMode ? '#09090B' : '#ffffff',
          },
        },
      }}
    />
  )
}

export function AppContent() {
  return (
    <ThemeProvider>
      <div className="min-h-screen bg-[#FAFAFB] text-zinc-900 transition-colors duration-300 selection:bg-[#FF0050]/20 selection:text-zinc-950 dark:bg-[#09090B] dark:text-zinc-100 dark:selection:bg-[#FF0050]/30 dark:selection:text-white">
        <AppRoutes />
        <ScrollToTop />
        <ClientToaster />
      </div>
    </ThemeProvider>
  )
}

function App() {
  return (
    <SeoProvider>
      <BrowserRouter
        future={{
          v7_startTransition: true,
          v7_relativeSplatPath: true,
        }}
      >
        <AppContent />
      </BrowserRouter>
    </SeoProvider>
  )
}

export default App
