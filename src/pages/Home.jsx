import { useState } from 'react'
import Slider from '../components/Slider/Slider.jsx'
import Button from '../components/Button/Button.jsx'
import Modal from '../components/Modal/Modal.jsx'
import './Home.css'

const FEATURES = [
  { title: 'Vite', description: 'Instant dev server start and lightning-fast HMR.' },
  { title: 'Vanilla CSS', description: 'Themeable via design tokens — no framework lock-in.' },
  { title: 'Swiper', description: 'The only runtime dependency, for sliders and carousels.' },
  { title: 'Reusable', description: 'Self-contained components, ready to copy into any project.' },
]

/**
 * Home — the landing route. Demonstrates Slider, Button, and Modal together
 * as a reference for how the boilerplate's components compose.
 */
function Home() {
  const [modalOpen, setModalOpen] = useState(false)

  return (
    <div className="home">
      <section className="home__hero">
        <h1>Ship your next project faster</h1>
        <p>
          A Vite + React boilerplate with vanilla CSS, a token-based theme,
          and three ready-to-use components.
        </p>
        <div className="home__actions">
          <Button size="lg">Get started</Button>
          <Button
            variant="outline"
            size="lg"
            onClick={() => setModalOpen(true)}
          >
            Learn more
          </Button>
        </div>
      </section>

      <section className="home__features">
        <h2>Built in</h2>
        <Slider
          spaceBetween={24}
          breakpoints={{
            640: { slidesPerView: 2 },
            1024: { slidesPerView: 4 },
          }}
        >
          {FEATURES.map((feature) => (
            <article key={feature.title} className="home__card">
              <h3>{feature.title}</h3>
              <p>{feature.description}</p>
            </article>
          ))}
        </Slider>
      </section>

      <Modal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title="About this boilerplate"
      >
        <p>
          This starter ships with a Slider, Button, and Modal component, all
          themed from a single <code>variables.css</code> file. Copy the{' '}
          <code>components/</code> folder into any project to reuse them.
        </p>
        <Button onClick={() => setModalOpen(false)}>Got it</Button>
      </Modal>
    </div>
  )
}

export default Home
