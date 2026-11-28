import { Link } from 'react-router-dom'
import { FiChevronRight } from 'react-icons/fi'

export default function Breadcrumbs({ items }) {
  if (!Array.isArray(items) || items.length === 0) return null

  return (
    <nav aria-label="Breadcrumb" className="mb-6">
      <ol className="flex flex-wrap items-center gap-1.5 text-sm text-zinc-700 dark:text-zinc-300">
        {items.map((item, index) => {
          const isLast = index === items.length - 1
          return (
            <li key={item.path || item.name} className="inline-flex items-center gap-1.5">
              {index > 0 && (
                <FiChevronRight
                  size={14}
                  aria-hidden="true"
                  className="text-zinc-500 dark:text-zinc-400"
                />
              )}
              {isLast ? (
                <span aria-current="page" className="font-medium text-zinc-950 dark:text-white">
                  {item.name}
                </span>
              ) : (
                <Link
                  to={item.path}
                  className="rounded-md px-1 py-0.5 transition-colors hover:text-teal-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00F2EA] dark:hover:text-[#00F2EA]"
                >
                  {item.name}
                </Link>
              )}
            </li>
          )
        })}
      </ol>
    </nav>
  )
}
