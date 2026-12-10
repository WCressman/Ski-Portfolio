import { SkiSign, SkiSignPost } from '../skisign'
import { navigate } from '../router'

export function Home() {
  return (
    <>
      <header id="hero">
        <h1>william cressman, waterloo cs</h1>
      </header>
      <section id="trails">
        <SkiSignPost>
          <SkiSign difficulty="green" onClick={() => navigate('about')}>the ski journey</SkiSign>
          <SkiSign difficulty="blue" onClick={() => navigate('projects')}>projects</SkiSign>
          <SkiSign difficulty="black" onClick={() => navigate('experience')}>work experience</SkiSign>
          <SkiSign difficulty="double-black" onClick={() => navigate('contact')}>chairlift chat</SkiSign>
        </SkiSignPost>
      </section>
      {/* CS webring: pinned to the bottom-left corner, over the snow. */}
      <nav className="webring" aria-label="CS webring">
        <a href="https://cs.uwatering.com/#https://wcressman.com/?nav=prev" aria-label="Previous site in the webring">
          ←
        </a>
        <a href="https://cs.uwatering.com/#https://wcressman.com/" target="_blank" rel="noreferrer">
          <img src="https://cs.uwatering.com/icon.black.svg" alt="CS Webring" width={24} />
        </a>
        <a href="https://cs.uwatering.com/#https://wcressman.com/?nav=next" aria-label="Next site in the webring">
          →
        </a>
      </nav>
    </>
  )
}
