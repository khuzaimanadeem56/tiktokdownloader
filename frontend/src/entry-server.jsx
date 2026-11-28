import { renderToString } from 'react-dom/server'
import { StaticRouter } from 'react-router-dom/server'
import { AppContent } from './App.jsx'
import { SeoProvider } from './context/SeoContext.jsx'

export function render(url) {
  let collectedHead = {}
  const handleCollect = (meta) => {
    collectedHead = meta
  }

  const html = renderToString(
    <SeoProvider onCollect={handleCollect}>
      <StaticRouter location={url}>
        <AppContent />
      </StaticRouter>
    </SeoProvider>,
  )

  return { html, head: collectedHead }
}
