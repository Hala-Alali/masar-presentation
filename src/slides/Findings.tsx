import { motion, useTransform } from 'motion/react'
import { AircraftProfile } from '../components/AircraftProfiles'
import { Cue, DrawLine, useCue, useIllustrationTime } from '../components/Infographic'
import type { IllustrationTime } from '../components/Infographic'
import { findings, formatNumber } from '../content'

const [a320, b77w] = findings.aircraft
const aircraftNames = { A320: 'Airbus narrowbody', B77W: 'Boeing 777-300ER' } as const

function ComparisonValue({
  time, index, value, maximum, fuel = false,
}: {
  time: IllustrationTime
  index: number
  value: number
  maximum: number
  fuel?: boolean
}) {
  const phase = useCue(time, 210 + index * 200, 930 + index * 200)
  const span = useTransform(phase, (progress) => progress * value / maximum)

  return (
    <div className="aircraft-value">
      <p>{fuel ? '' : '≈'}{formatNumber(value)}{fuel && <> <small>kg</small></>}</p>
      <div className="aircraft-value-track" aria-hidden="true">
        <motion.span style={{ scaleX: span }} data-bar={fuel ? 'fuel' : 'residents'} initial={false} />
      </div>
    </div>
  )
}

function AircraftComparison({ time }: { time: IllustrationTime }) {
  const fuelRatio = Math.round(b77w.fuelKg / a320.fuelKg)

  return (
    <section className="aircraft-comparison" aria-labelledby="comparison-heading">
      <div className="aircraft-comparison-intro">
        <div>
          <h2 id="comparison-heading">Aircraft type has the largest effect</h2>
          <p>Modelled departures on the same route</p>
        </div>
        <div className="aircraft-ratio">
          <strong>≈{fuelRatio}×</strong>
          <span>B77W fuel<br />vs A320</span>
        </div>
      </div>
      <table className="aircraft-table">
        <colgroup><col className="aircraft-profile-column" /><col /><col /></colgroup>
        <thead>
          <tr>
            <th scope="col">Aircraft profiles</th>
            <th scope="col">Fuel to {formatNumber(findings.altitudeFt)} ft</th>
            <th scope="col">Residents above <span className="aircraft-threshold">{findings.noiseThresholdDb} dB per departure</span></th>
          </tr>
        </thead>
        <tbody>
          {findings.aircraft.map(({ type, fuelKg, residents }, index) => (
            <tr key={type} className={index === 0 ? 'aircraft-row' : 'aircraft-row aircraft-row--widebody'}>
              <th scope="row">
                <div className="aircraft-designation"><strong>{type}</strong><span>{aircraftNames[type]}</span></div>
                <AircraftProfile type={type} />
              </th>
              <td><ComparisonValue time={time} index={index} value={fuelKg} maximum={b77w.fuelKg} fuel /></td>
              <td><ComparisonValue time={time} index={index} value={residents} maximum={b77w.residents} /></td>
            </tr>
          ))}
        </tbody>
      </table>
      <p className="aircraft-evidence">The comparison for flights observed on {findings.observationDate} showed the same pattern.</p>
      <p className="profile-source">Schematic aircraft profiles · lengths from Airbus and Boeing</p>
    </section>
  )
}

function SharedDeparture({ time }: { time: IllustrationTime }) {
  const { identifier, routes, sharedDistanceNm } = findings.runway
  const exits = Array.from({ length: routes }, (_, index) => 41 + index * 17)
  const junction = useCue(time, 1120, 1350)

  return (
    <figure className="route-figure">
      <svg viewBox="0 0 650 180" fill="none" role="img" aria-label={identifier + ' runway, ' + sharedDistanceNm + ' nautical miles shared, ' + routes + ' diverging departures'}>
        <path d="M2 93h70v15H2zM10 100.5h53" className="departure-runway" />
        <path d="M72 100H342" className="shared-route-guide" />
        <path d="M72 56v10m0-5h270m0-5v10M72 69v20m270-20v20" className="route-dimension-line" />
        <text x="206" y="51" textAnchor="middle" className="diagram prominent">{sharedDistanceNm} NM</text>
        <text x="3" y="133" className="diagram">{identifier}</text>
        <text x="207" y="128" textAnchor="middle" className="diagram">Over Jeddah</text>

        <DrawLine time={time} from={500} to={1300} d="M72 100H342" className="shared-route-drawn" name="shared-segment" />
        <motion.circle cx="342" cy="100" r="5" className="route-fork" style={{ opacity: junction }} initial={false} />
        {exits.map((y, index) => (
          <DepartureBranch key={y} time={time} y={y} index={index} />
        ))}
        <text x="650" y="180" textAnchor="end" className="diagram">{routes} diverging routes</text>
      </svg>
    </figure>
  )
}

function DepartureBranch({ time, y, index }: { time: IllustrationTime; y: number; index: number }) {
  const start = 1280 + index * 47
  const opacity = useCue(time, start + 440, start + 560)

  return (
    <g data-branch={index + 1}>
      <DrawLine time={time} from={start} to={start + 540} d={'M342 100C436 100 486 ' + y + ' 584 ' + y + 'H639'} className="route-branch-line" name="route-branch" />
      <motion.circle cx="639" cy={y} r="3.4" className="route-branch-pin" style={{ opacity }} initial={false} />
    </g>
  )
}

function AltitudeCap({ time }: { time: IllustrationTime }) {
  const { cap } = findings
  const chartOpacity = useCue(time, 1820, 2150)

  return (
    <section className="altitude-restriction" aria-labelledby="cap-heading">
      <h2 id="cap-heading">A {formatNumber(cap.altitudeFt)} ft cap nearly doubles fuel</h2>
      <p>{cap.routes.join(' and ')} stay at or below the cap for an extended segment.</p>
      <div className="cap-comparison">
        <figure>
          <motion.svg viewBox="0 0 262 105" fill="none" role="img" aria-label="Climb schematic showing an extended level segment at the altitude cap" style={{ opacity: chartOpacity }} initial={false}>
            <path d="M6 22v72h248" className="cap-axis" />
            <path d="M6 51h248" className="cap-axis cap-axis--guide" />
            <path d="M12 88C66 84 115 52 162 27L194 10" className="cap-baseline" />
            <DrawLine time={time} from={1960} to={2630} d="M12 88C59 84 103 51 129 51H224l31-20" className="cap-limited" name="altitude-limited-climb" />
            <text x="14" y="43" className="diagram">{formatNumber(cap.altitudeFt)} ft</text>
          </motion.svg>
          <figcaption>Climb schematic</figcaption>
        </figure>
        <Cue time={time} from={2290} name="fuel-penalty">
          <dl className="cap-values">
            <div><dt>Baseline</dt><dd>{formatNumber(a320.fuelKg)} <small>kg</small></dd></div>
            <span aria-hidden="true">→</span>
            <div><dt>With cap</dt><dd>{formatNumber(cap.fuelKg)} <small>kg</small></dd></div>
          </dl>
        </Cue>
      </div>
      <p className="cap-atc">In practice, ATC usually lifts the limit.</p>
    </section>
  )
}

export function Findings() {
  const time = useIllustrationTime(2860)
  const { altitudeFt, runway, assumptions } = findings

  return (
    <div className="infographic findings-redesign">
      <header className="infographic-header">
        <h1 id="slide-title" className="slide-title">What the calculator taught us</h1>
      </header>
      <AircraftComparison time={time} />
      <aside className="technical-findings" aria-label="Runway and altitude findings">
        <section className="route-finding" aria-labelledby="shared-departure-heading">
          <h2 id="shared-departure-heading">{runway.sharedDistanceNm} NM shared by eight routes</h2>
          <p>All runway {runway.identifier} routes share the departure over Jeddah. Modelled fuel and noise to {formatNumber(altitudeFt)} ft are identical. The routes diverge after leaving the city.</p>
          <SharedDeparture time={time} />
          <p className="technical-caption">Route schematic</p>
        </section>
        <AltitudeCap time={time} />
      </aside>
      <footer className="infographic-footer findings-evidence-footer">
        <p><strong>Model assumptions</strong> · Exact route following, {assumptions.massPercentMaximum}% of maximum aircraft mass, no wind.</p>
      </footer>
    </div>
  )
}
