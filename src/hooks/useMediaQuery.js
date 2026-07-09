import { useEffect, useState } from 'react'

/**
 * useMediaQuery — tracks whether a CSS media query currently matches.
 *
 * @param {string} query - A media query string, e.g. `'(min-width: 768px)'`.
 * @returns {boolean} Whether the query currently matches.
 *
 * @example
 * const isDesktop = useMediaQuery('(min-width: 1024px)')
 */
function useMediaQuery(query) {
  const [matches, setMatches] = useState(() => window.matchMedia(query).matches)

  useEffect(() => {
    const mediaQueryList = window.matchMedia(query)
    const handleChange = () => setMatches(mediaQueryList.matches)

    handleChange()
    mediaQueryList.addEventListener('change', handleChange)
    return () => mediaQueryList.removeEventListener('change', handleChange)
  }, [query])

  return matches
}

export default useMediaQuery
