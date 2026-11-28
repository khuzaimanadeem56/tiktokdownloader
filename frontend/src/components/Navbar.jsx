import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { FiDownload, FiMenu, FiMoon, FiSun, FiX } from 'react-icons/fi'
import { useTheme } from '../context/ThemeContext'
import { SITE_NAME } from '../config/site'

const navItems = [
  { label: 'Home', path: '/' },
  { label: 'MP3', path: '/tiktok-mp3-downloader' },
  { label: 'Photos', path: '/tiktok-photo-downloader' },
  { label: 'Slideshows', path: '/tiktok-slideshow-downloader' },
  { label: 'Blog', path: '/blog' },
  { label: 'FAQ', path: '/faq' },
]

export default function Navbar() {
  const { darkMode, setDarkMode } = useTheme()
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 border-b border-zinc-200/90 bg-white/85 backdrop-blur-xl transition-colors duration-300 dark:border-white/[0.08] dark:bg-[#09090B]/85">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Link
          to="/"
          onClick={() => setMobileMenuOpen(false)}
          className="group flex items-center gap-2.5 rounded-xl text-base font-bold tracking-tight text-zinc-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00F2EA] dark:text-white"
        >
          <span className="relative inline-flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-[#00D8D1] via-[#00F2EA] to-[#FF0050] p-[1.5px] shadow-[0_6px_20px_-6px_rgba(0,216,209,0.45)] transition-transform duration-200 group-hover:scale-105 dark:p-[1px] dark:shadow-[0_0_24px_-6px_rgba(0,242,234,0.6)]">
            <span className="flex h-full w-full items-center justify-center rounded-[10.5px] bg-white text-zinc-950 dark:rounded-[11px] dark:bg-[#09090B] dark:text-white">
              <FiDownload size={16} aria-hidden="true" className="text-teal-700 dark:text-[#00F2EA]" />
            </span>
          </span>
          <span className="flex items-center gap-2">
            <span>{SITE_NAME}</span>
            <span className="hidden rounded-full border border-zinc-300 bg-zinc-100 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-zinc-700 sm:inline-block dark:border-white/15 dark:bg-white/[0.06] dark:text-zinc-200">
              HD
            </span>
          </span>
        </Link>

        <nav aria-label="Main navigation" className="hidden items-center gap-1 md:flex">
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === '/'}
              className={({ isActive }) =>
                `rounded-lg px-3 py-2 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00F2EA] ${
                  isActive
                    ? 'bg-zinc-900/[0.08] text-zinc-950 dark:bg-white/[0.1] dark:text-white'
                    : 'text-zinc-700 hover:bg-zinc-900/[0.05] hover:text-zinc-950 dark:text-zinc-300 dark:hover:bg-white/[0.06] dark:hover:text-white'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={setDarkMode}
            title={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
            aria-label={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
            className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-xl border border-zinc-300 bg-zinc-100 text-zinc-800 transition-all hover:border-zinc-400 hover:bg-zinc-200 hover:text-zinc-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00F2EA] dark:border-white/15 dark:bg-white/[0.06] dark:text-zinc-200 dark:hover:border-white/25 dark:hover:bg-white/[0.12] dark:hover:text-white"
          >
            {darkMode ? (
              <FiSun size={16} aria-hidden="true" className="text-amber-400" />
            ) : (
              <FiMoon size={16} aria-hidden="true" className="text-zinc-800" />
            )}
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-xl border border-zinc-300 bg-zinc-100 text-zinc-800 transition-colors hover:border-zinc-400 hover:bg-zinc-200 hover:text-zinc-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00F2EA] md:hidden dark:border-white/15 dark:bg-white/[0.06] dark:text-zinc-200 dark:hover:border-white/25 dark:hover:bg-white/[0.12] dark:hover:text-white"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? (
              <FiX size={18} aria-hidden="true" />
            ) : (
              <FiMenu size={18} aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <nav
          aria-label="Mobile navigation"
          className="border-t border-zinc-200 bg-white/95 px-4 py-3 backdrop-blur-xl md:hidden dark:border-white/[0.08] dark:bg-[#09090B]/95"
        >
          <div className="flex flex-col gap-1">
            {navItems.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.path === '/'}
                onClick={() => setMobileMenuOpen(false)}
                className={({ isActive }) =>
                  `rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00F2EA] ${
                    isActive
                      ? 'bg-zinc-900/[0.08] text-zinc-950 dark:bg-white/[0.1] dark:text-white'
                      : 'text-zinc-700 hover:bg-zinc-900/[0.04] hover:text-zinc-950 dark:text-zinc-300 dark:hover:bg-white/[0.05] dark:hover:text-white'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </div>
        </nav>
      )}
    </header>
  )
}
