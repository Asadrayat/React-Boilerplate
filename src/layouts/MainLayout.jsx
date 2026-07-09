import './MainLayout.css'

const NAV_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
]

/**
 * MainLayout — persistent page shell (nav header + footer) wrapping the
 * current route. Navigation intercepts clicks and calls `onNavigate`
 * instead of doing a full page load, so route transitions stay client-side.
 *
 * @param {object} props
 * @param {string} props.pathname - Current route path, used to highlight the active link.
 * @param {(to: string) => void} props.onNavigate - Called with the target path when a nav link is clicked.
 * @param {import('react').ReactNode} props.children - The routed page content.
 */
function MainLayout({ pathname, onNavigate, children }) {
  const handleClick = (event, to) => {
    event.preventDefault()
    onNavigate(to)
  }

  return (
    <div className="main-layout">
      <header className="main-layout__header">
        <nav className="main-layout__nav">
          {NAV_LINKS.map((link) => (
            <a
              key={link.to}
              href={link.to}
              className={
                pathname === link.to
                  ? 'main-layout__link main-layout__link--active'
                  : 'main-layout__link'
              }
              onClick={(event) => handleClick(event, link.to)}
            >
              {link.label}
            </a>
          ))}
        </nav>
      </header>

      <main className="main-layout__content">{children}</main>

      <footer className="main-layout__footer">
        <p>React Boilerplate</p>
      </footer>
    </div>
  )
}

export default MainLayout
