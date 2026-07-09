/**
 * About — a minimal second route, proving pages are code-split
 * independently (check the Network tab for a separate chunk on navigation).
 */
function About() {
  return (
    <div>
      <h1>About</h1>
      <p>
        This page is lazy-loaded independently from Home — it only downloads
        when you navigate here.
      </p>
    </div>
  )
}

export default About
