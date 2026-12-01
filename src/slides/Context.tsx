import { AviationIcon, Chapter, RouteIllustration, imagePath } from '../components/Brochure'
import { Reveal, SlideHeading } from '../components/Slide'
import { departures, references, routeCount } from '../deckData'
import { formatNumber } from '../content'

export function ProblemChapter() {
  return (
    <Chapter
      title="The problem" description="A departure decision can change fuel burn, emissions and the noise communities experience."
      image="departure-city" alt="Illustrative scene of an airliner climbing beside a Red Sea coastal city" theme="city"
    />
  )
}

const impacts = [
  { icon: 'fuel', title: 'Fuel', copy: 'Fuel burned during the climb over the city.' },
  { icon: 'carbon', title: 'CO₂', copy: 'Each kg of fuel produces ' + departures.co2PerKg + ' kg of CO₂.' },
  { icon: 'noise', title: 'Noise', copy: 'How many residents hear the departure in northern Jeddah, and how loudly.' },
] as const

export function DepartureProblem() {
  return (
    <div className="brochure spread problem-spread">
      <SlideHeading>Why departure routes matter</SlideHeading>
      <div className="problem-content">
        <Reveal className="problem-volume" delay={0.12}>
          <strong className="display-stat">{formatNumber(310_000)}<span>+</span></strong>
          <p className="stat-description">Flights arriving at and departing<br />Jeddah airport in 2025</p>
          <p className="body-copy">Published routes set the path and altitude constraints. Runway, route, aircraft type and time of day can change the impact.</p>
          <a className="source-link" href={references.airportTraffic} target="_blank" rel="noreferrer">GASTAT · Air Transport Statistics 2025</a>
        </Reveal>
        <Reveal className="problem-route" delay={0.23}>
          <RouteIllustration variant="city" />
          <p className="visual-caption">Departure schematic</p>
        </Reveal>
      </div>
      <Reveal className="impact-strip" delay={0.33}>
        {impacts.map((impact) => (
          <div key={impact.icon}>
            <AviationIcon name={impact.icon} />
            <section><h2>{impact.title}</h2><p>{impact.copy}</p></section>
          </div>
        ))}
      </Reveal>
      <Reveal className="spread-note" delay={0.43}>
        <strong>30% by 2032</strong> is the flight emissions target cited by SANS. MASAR links departure decisions to emissions and community noise goals.
      </Reveal>
    </div>
  )
}

const terms = [
  ['Fuel to 10,000 ft', 'Fuel burned from takeoff to 10,000 ft, the part of the example climb over the city.'],
  ['Lₐₘₐₓ', 'The highest A-weighted sound level at a ground location during one departure, in dB. The calculator reports exposure above 65 dB.'],
  ['Noise footprint', 'The area where the sound level of one departure exceeds a specified threshold.'],
  ['Modelled', 'An estimate computed using scientific models. The calculator outputs are modelled values.'],
] as const

export function Glossary() {
  return (
    <div className="brochure split glossary">
      <div className="spread-panel panel-navy">
        <SlideHeading>The terms<br />we need</SlideHeading>
        <Reveal delay={0.12}>
          <div className="runway-total"><strong className="display-stat">{routeCount}</strong><span>Jeddah routes<br />in the calculator</span></div>
          <dl className="runway-pairs">
            {departures.runways.map((runway) => (
              <div key={runway}><dt>{runway}</dt><dd>{departures.routesPerRunway} routes</dd></div>
            ))}
          </dl>
        </Reveal>
        <Reveal className="glossary-short" delay={0.21}>
          <dl>
            <div><dt>SID</dt><dd>A standard instrument departure, published with waypoints and altitude constraints.</dd></div>
            <div><dt>Waypoint</dt><dd>A named position with coordinates, such as JN276.</dd></div>
          </dl>
        </Reveal>
      </div>
      <Reveal className="spread-panel glossary-definitions" delay={0.22}>
        <dl>
          {terms.map(([term, definition]) => (
            <div key={term}><dt>{term === 'Lₐₘₐₓ' ? <>L<sub>Amax</sub></> : term}</dt><dd>{definition}</dd></div>
          ))}
        </dl>
      </Reveal>
    </div>
  )
}
export function SFACContext() {
  const sfacDirections = [
    {
      number: '01',
      title: 'Airspace Efficiency',
      copy: 'Improving the efficiency of airspace organization and operations.',
    },
    {
      number: '02',
      title: 'Environmental Performance',
      copy: 'Supporting more environmentally efficient aviation operations.',
    },
    {
      number: '03',
      title: 'Airspace Optimization',
      copy: 'Optimizing airspace structures to accommodate future traffic demands.',
    },
  ]

  return (
    <div className="brochure spread problem-spread">
      <SlideHeading>MASAR × SFAC</SlideHeading>

      <Reveal delay={0.12}>
        <div style={{ maxWidth: '1000px', marginBottom: '36px' }}>
          <h2>Saudi Future Airspace Concept</h2>
          <p className="body-copy">
            SFAC aims to modernize Saudi airspace to accommodate future air
            traffic demands while enhancing efficiency, capacity, flexibility,
            safety, and environmental performance.
          </p>
        </div>
      </Reveal>

      <Reveal delay={0.22}>
        <h2 style={{ marginBottom: '24px' }}>Key SFAC Directions</h2>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
            gap: '0',
            borderTop: '1px solid rgba(100,120,140,0.25)',
            borderBottom: '1px solid rgba(100,120,140,0.25)',
            padding: '28px 0',
          }}
        >
          {sfacDirections.map((item, index) => (
            <div
              key={item.number}
              style={{
                padding: '8px 28px',
                borderRight:
                  index !== 2
                    ? '1px solid rgba(100,120,140,0.25)'
                    : 'none',
              }}
            >
              <span
                style={{
                  display: 'block',
                  fontSize: '1rem',
                  fontWeight: 700,
                  letterSpacing: '0.12em',
                  color: '#16858b',
                  marginBottom: '18px',
                }}
              >
                {item.number}
              </span>

              <h2 style={{ marginBottom: '12px' }}>{item.title}</h2>

              <p className="body-copy">{item.copy}</p>
            </div>
          ))}
        </div>
      </Reveal>

      <Reveal delay={0.32}>
        <div
          style={{
            marginTop: '32px',
            padding: '24px 28px',
            background: '#142d49',
            borderRadius: '12px',
            color: '#ffffff',
          }}
        >
          <h2 style={{ color: '#ffffff', marginBottom: '12px' }}>
            MASAR's relevance
          </h2>

          <p style={{ color: '#e1eaf2', lineHeight: 1.7 }}>
            MASAR compares SID departure alternatives at Jeddah Airport through
            fuel consumption, CO₂ emissions, and noise metrics, relating its
            analysis to SFAC's broader directions toward airspace efficiency
            and environmental performance.
          </p>
        </div>
      </Reveal>
    </div>
  )
}
export function IdeaChapter() {
  return (
    <Chapter
      title="The idea" description="A what-if calculator for departure routes."
      image="runway" alt="Illustrative civil aviation runway and a taxiing airliner" theme="runway"
    />
  )
}

const inputs = [
  ['route', 'Departure route (SID) and runway'],
  ['plane', 'Aircraft type'],
  ['calendar', 'Departures per day'],
] as const
const outputs = [
  ['fuel', 'Fuel and CO₂ to 10,000 ft'],
  ['noise', 'Noise footprint on the Jeddah map'],
  ['grid', 'Residents and nearest neighbourhoods'],
  ['report', 'Daily and annual totals'],
] as const

export function CalculatorIdea() {
  return (
    <div className="brochure spread calculator-idea">
      <SlideHeading>A what-if calculator for departure routes</SlideHeading>
      <div className="calculator-body">
        <Reveal className="calculator-list" delay={0.14}>
          <h2>You choose</h2>
          <ul>{inputs.map(([icon, text]) => <li key={icon}><AviationIcon name={icon} />{text}</li>)}</ul>
        </Reveal>
        <Reveal className="calculator-figure" delay={0.22}>
          <RouteIllustration variant="calc" />
          <p className="visual-caption">Departure and noise footprint schematic</p>
        </Reveal>
        <Reveal className="calculator-list" delay={0.31}>
          <h2>You get</h2>
          <ul>{outputs.map(([icon, text]) => <li key={icon}><AviationIcon name={icon} />{text}</li>)}</ul>
        </Reveal>
      </div>
    </div>
  )
}

export function BuiltChapter() {
  return (
    <div className="brochure split built-spread">
      <div className="built-image">
        <Reveal delay={0.1}>
          <img src={imagePath('source-climb')} alt="Source-deck schematic of a departure climb and its illustrative noise footprint" />
          <p className="visual-caption">Departure climb illustration from the MASAR source deck</p>
        </Reveal>
      </div>
      <div className="spread-panel built-copy">
        <SlideHeading>What we built</SlideHeading>
        <Reveal delay={0.22}><p>Calculator and map</p></Reveal>
      </div>
    </div>
  )
}
