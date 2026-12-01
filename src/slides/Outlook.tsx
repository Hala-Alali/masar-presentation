import { SlideLink, imagePath } from '../components/Brochure'
import { Reveal, SlideHeading } from '../components/Slide'
import { references } from '../deckData'

export function Links() {
  return (
    <div className="brochure split links-spread">
      <div className="spread-panel panel-navy links-copy">
        <SlideHeading>Explore<br />the project</SlideHeading>
        <Reveal className="links-list" delay={0.16}>
          <section>
            <SlideLink href={references.copilot}>Open Masar Copilot</SlideLink>
            <p>Ask a question and compare results on the Board.</p>
          </section>
          <section>
            <SlideLink href={references.demo}>Open the Map 2 demo</SlideLink>
            <p>Choose Flight mode → Scenario (what-if).</p>
          </section>
          <section>
            <SlideLink href={references.repository}>View the project repository</SlideLink>
            <p>MASAR source code and project materials.</p>
          </section>
        </Reveal>
      </div>
      <div className="links-art">
        <Reveal delay={0.2}>
          <img src={imagePath('source-routes')} alt="Source-deck illustration of several departure climbs from the same airport area" />
          <p className="visual-caption">Route comparison illustration from the MASAR source deck</p>
        </Reveal>
      </div>
    </div>
  )
}

export function Commitment() {
  return (
    <div className="brochure split commitment-spread">
      <div className="commitment-brand">
        <h1 id="slide-title" className="sr-only">SANS Commitment to Sustainability</h1>
        <Reveal><img src={imagePath('source-sans-commitment')} alt="SANS Commitment to Sustainability" /></Reveal>
      </div>
      <div className="commitment-visual">
        <img src={imagePath('source-sustainability')} alt="A distant aircraft above a mountain range and clouds" />
      </div>
    </div>
  )
}
