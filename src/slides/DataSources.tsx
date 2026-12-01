import { Reveal, SlideHeading } from '../components/Slide'
import { caseCount, references } from '../deckData'

const layers = [
  {
    id: 'A1',
    logos: [{ file: 'sans.svg', alt: '' }],
    name: 'Published procedures',
    source: 'SANS eAIP',
    detail: 'Departure procedures for 34C and 34L',
    use: 'Defines the waypoints, routing and restrictions a simulated flight follows.',
    path: 'blob/main/data/A1_Procedures.csv',
  },
  {
    id: 'A2',
    logos: [{ file: 'wingbits.svg', alt: '' }],
    name: 'Observed flights',
    source: 'Wingbits ADS-B',
    detail: 'Position reports from 1 October 2026',
    use: 'Reconstructs actual departures and compares them with published routes.',
    path: 'blob/main/docs/A2_METHODS.md',
  },
  {
    id: 'A3',
    logos: [{ file: 'openap.png', alt: '' }],
    name: 'Aircraft performance',
    source: 'OpenAP',
    detail: 'Aircraft, engine and fuel-flow models',
    use: 'Models climb fuel burn for the CO₂ estimate.',
    path: 'tree/main/fuel-weather',
  },
  {
    id: 'A4',
    logos: [{ file: 'copernicus.png', alt: 'Copernicus Climate Change Service' }],
    name: 'Weather',
    source: 'ERA5T',
    detail: 'Surface and pressure-level weather',
    use: 'Uses wind to estimate true airspeed and fuel burn from observed tracks.',
    path: 'blob/main/src/sans_a2/fuel_weather.py',
  },
  {
    id: 'A5',
    logos: [{ file: 'easa.svg', alt: '' }, { file: 'ecac.png', alt: '' }],
    name: 'Aircraft noise',
    source: 'EASA ANP 2.3 and ECAC Doc 29',
    detail: 'Aircraft noise tables and calculation method',
    use: 'Models ground noise levels and maps their contours.',
    path: 'blob/main/noise-population/docs/a5/methodology_a5.md',
  },
  {
    id: 'A6',
    logos: [{ file: 'worldpop.png', alt: '' }],
    name: 'Population',
    source: 'WorldPop Saudi Arabia 2026',
    detail: 'Estimated residents in 100 m grid cells',
    use: 'Estimates how many residents live within each modelled noise contour.',
    path: 'blob/main/noise-population/docs/a6/methodology_a6.md',
  },
]

export function DataSources() {
  return (
    <div className="brochure spread data-sources">
      <SlideHeading>The data behind MASAR</SlideHeading>
      <Reveal delay={0.12}>
        <ul className="data-source-grid" role="list" aria-label="MASAR data layers A1 to A6">
          {layers.map(({ id, name, source, detail, use, path, logos }) => (
            <li className="data-source-tile" key={id}>
              <div className="data-source-logos">
                {logos.map(({ file, alt }) => (
                  <img key={file} src={'/images/data-sources/' + file} alt={alt} />
                ))}
              </div>
              <h2 className="data-layer">
                <span className="data-layer-code">{id}</span>
                <a className="data-layer-link" href={references.repository + '/' + path} target="_blank" rel="noreferrer">
                  {name} <span aria-hidden="true">↗</span>
                </a>
              </h2>
              <div className="data-source-label">
                <strong>{source}</strong>
                <span>{detail}</span>
              </div>
              <p className="data-source-use">{use}</p>
            </li>
          ))}
        </ul>
      </Reveal>
      <Reveal className="spread-note data-scenario-note" delay={0.23}>
        <p>Map 2’s <strong>{caseCount} what-if scenarios</strong> simulate climbs in still air. A2 tracks and A4 weather support the separate observed-flight workflow.</p>
      </Reveal>
    </div>
  )
}
