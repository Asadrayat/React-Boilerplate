import { lazy, Suspense, useCallback, useEffect, useState } from 'react'
import MainLayout from './layouts/MainLayout.jsx'
import './App.css'

const Home = lazy(() => import('./pages/Home.jsx'))
const About = lazy(() => import('./pages/About.jsx'))

const ROUTES = {
  '/': Home,
  '/about': About,
}

/**
 * App — the root component. Owns a minimal client-side router: no router
 * library is installed (Swiper is the only allowed runtime dependency), so
 * routes are matched by pathname and pushed via the History API directly.
 * Each route in `ROUTES` is `lazy`-loaded, so navigating only downloads the
 * page you actually visit.
 */
function App() {
  const [pathname, setPathname] = useState(window.location.pathname)

  useEffect(() => {
    const handlePopState = () => setPathname(window.location.pathname)
    window.addEventListener('popstate', handlePopState)
    return () => window.removeEventListener('popstate', handlePopState)
  }, [])

  const navigate = useCallback((to) => {
    window.history.pushState({}, '', to)
    setPathname(to)
  }, [])

  const Page = ROUTES[pathname] ?? Home

  return (
    <MainLayout pathname={pathname} onNavigate={navigate}>
      <Suspense fallback={<p className="app__loading">Loading…</p>}>
        <Page />
      </Suspense>
    </MainLayout>
  )
}

export default App
