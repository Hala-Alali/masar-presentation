import { motion, useTransform } from 'motion/react'
import { imagePath } from '../components/Brochure'
import { Cue, DrawLine, Leader, useCue, useIllustrationTime } from '../components/Infographic'
import type { IllustrationTime, Point } from '../components/Infographic'
import { stages } from '../content'
import { departures } from '../deckData'

const groundTransform = 'matrix(1.04 -.105 .62 .52 418 574)'
const project = (x: number, y: number, height = 0): Point => [418 + 1.04 * x + 0.62 * y, 574 - 0.105 * x + 0.52 * y - height]
const polygon = (points: Point[]) => points.map((point) => point.join(',')).join(' ')

const climbWaypoints = [
  [52, 154, 0], [213, 151, 29], [397, 146, 69], [570, 139, 133], [723, 127, 225],
] as const
const climb = climbWaypoints.map(([x, y, height]) => project(x, y, height))
const lastWaypoint = climbWaypoints[climbWaypoints.length - 1]

const samples = climb.slice(1).flatMap(([x, y], index) => {
  const [startX, startY] = climb[index]
  const previous = climb[index - 1] ?? climb[index]
  const next = climb[index + 2] ?? climb[index + 1]
  const controlY1 = startY + (y - previous[1]) / 6
  const controlY2 = y - (next[1] - startY) / 6
  return Array.from({ length: 24 }, (_, sampleIndex) => {
    const t = (sampleIndex + 1) / 24
    const u = 1 - t
    return [
      startX + t * (x - startX),
      u ** 3 * startY + 3 * u ** 2 * t * controlY1 + 3 * u * t ** 2 * controlY2 + t ** 3 * y,
    ] as Point
  })
})
const track = [climb[0], ...samples]
const distances: number[] = [0]
track.slice(1).forEach(([x, y], index) => {
  distances.push(distances[index] + Math.hypot(x - track[index][0], y - track[index][1]))
})
const flightPath = 'M' + track.map(([x, y]) => x.toFixed(2) + ' ' + y.toFixed(2)).join('L')

function sampleTrack(progress: number): Point {
  const distance = progress * distances[distances.length - 1]
  const nextIndex = distances.findIndex((candidate) => candidate >= distance)
  if (nextIndex <= 0) return track[0]
  const t = (distance - distances[nextIndex - 1]) / (distances[nextIndex] - distances[nextIndex - 1])
  const [x, y] = track[nextIndex - 1]
  const [endX, endY] = track[nextIndex]
  return [x + (endX - x) * t, y + (endY - y) * t]
}

const roadsAlong = [25, 58, 102, 140, 187, 229, 273, 315]
const roadsAcross = [246, 292, 348, 395, 445, 501, 551, 601, 656, 709, 765]
const blocks = roadsAcross.slice(0, -1).flatMap((x, column) =>
  roadsAlong.slice(0, -1).filter((y) => y > 59).map((y, row) => ({
    x: x + 11,
    y: y + 11,
    width: 18 + (column + row * 2) % 4 * 4,
    depth: 12 + (column * 2 + row) % 3 * 5,
    height: 6 + (column + row * 3) % 5 * 3,
  })),
)

const exposureCells = Array.from({ length: 14 * 8 }, (_, index) => {
  const x = 453 + (index % 14) * 19
  const y = 70 + Math.floor(index / 14) * 19
  const exposed = ((x + 9 - 484) / 246) ** 2 + ((y + 9 - 147) / 60) ** 2 < 1
  return { x, y, exposed }
})

function DepartureScene({ time }: { time: IllustrationTime }) {
  const progress = useCue(time, 480, 1880)
  const position = useTransform(progress, sampleTrack)
  const x = useTransform(position, (point) => point[0])
  const y = useTransform(position, (point) => point[1])
  const aircraftOpacity = useCue(time, 360, 550)
  const aircraftSize = useTransform(progress, [0, 1], [0.57, 1])
  const waypointOpacity = useCue(time, 950, 1550)
  const noiseOpacity = useCue(time, 2220, 2680)
  const residentsOpacity = useCue(time, 2790, 3170)

  return (
    <svg className="diagram-overlay workflow-scene" viewBox="0 0 1920 1080" role="img" aria-label="Schematic airport, departing aircraft, noise contours and population grid">
      <defs>
        <linearGradient id="workflow-ground" x1="0" y1="0" x2="1" y2="1" gradientUnits="objectBoundingBox">
          <stop stopColor="#e2f3f8" /><stop offset="1" stopColor="#f0f7f7" />
        </linearGradient>
      </defs>
      <polygon points={polygon([project(0, 0), project(820, 0), project(820, 353), project(0, 353)])} fill="#bedbe6" stroke="#93b9c9" strokeWidth="1.2" transform="translate(0 13)" />
      <g transform={groundTransform}>
        <rect width="820" height="353" fill="url(#workflow-ground)" stroke="#93b9c9" strokeWidth="1.5" />
        <path d="M240 0H820V54L710 54l-24 14-80-4-42 15-80-6-51 12-85-19-63-10Z" fill="#c4e7f0" stroke="#a8d5e1" />
        <path d="M25 103h192v114H25ZM36 223h151v28H36Z" fill="#d6e6eb" stroke="#aec8d4" />
        <path d="M36 168h182m-171 0V131h119v29m-45 16v39h89v-40" fill="none" stroke="#edf6f8" strokeWidth="7" />
        <path d="M35 117h171v17H35Z" fill="#ecf5f8" stroke="#aec8d4" />
        <path d="M25 142h197v24H25Z" fill="#426078" />
        <path d="M34 154h179" stroke="#e5f3f8" strokeWidth="2" strokeDasharray="10 7" />
        <path d="M32 145v18m4-18v18m176-18v18m4-18v18" stroke="#e5f3f8" strokeWidth="1.5" />
        {roadsAlong.slice(2).map((y) => <path key={y} d={'M239 ' + y + 'H811'} stroke="#a6c2cf" strokeWidth="1.5" />)}
        {roadsAcross.map((x) => <path key={x} d={'M' + x + ' 86v258'} stroke="#aec9d3" strokeWidth="1.5" />)}
      </g>
      {blocks.map(({ x, y, width, depth, height }) => (
        <g key={x + ':' + y}>
          <polygon points={polygon([project(x + width, y, height), project(x + width, y + depth, height), project(x + width, y + depth), project(x + width, y)])} fill="#96b6c8" />
          <polygon points={polygon([project(x, y + depth, height), project(x + width, y + depth, height), project(x + width, y + depth), project(x, y + depth)])} fill="#afcbd8" />
          <polygon points={polygon([project(x, y, height), project(x + width, y, height), project(x + width, y + depth, height), project(x, y + depth, height)])} fill="#edf6fa" stroke="#a7c4d3" strokeWidth="0.8" />
        </g>
      ))}
      <motion.g transform={groundTransform} style={{ opacity: noiseOpacity }} data-effect="noise" initial={false}>
        <ellipse cx="484" cy="147" rx="246" ry="60" className="workflow-contour contour-outside" />
        <ellipse cx="467" cy="149" rx="195" ry="44" className="workflow-contour contour-middle" />
        <ellipse cx="439" cy="152" rx="135" ry="29" className="workflow-contour contour-inside" />
      </motion.g>
      <motion.g transform={groundTransform} style={{ opacity: residentsOpacity }} data-effect="residents" initial={false}>
        {exposureCells.map(({ x, y, exposed }) => <rect key={x + ':' + y} className={exposed ? 'grid-cell grid-cell--lit' : 'grid-cell'} x={x} y={y} width="19" height="19" />)}
      </motion.g>
      <path className="workflow-ground-track" d={'M' + climb[0].join(' ') + 'L' + project(lastWaypoint[0], lastWaypoint[1]).join(' ')} />
      <motion.g style={{ opacity: waypointOpacity }} initial={false}>
        {climb.slice(1, -1).map(([x, y], index) => {
          const [groundX, groundY] = climbWaypoints[index + 1]
          const base = project(groundX, groundY)
          return <path key={x} className="workflow-drop-line" d={'M' + x + ' ' + y + 'V' + base[1]} />
        })}
      </motion.g>
      <DrawLine time={time} from={480} to={1880} d={flightPath} className="workflow-flight-line" name="departure-climb" />
      <motion.g style={{ opacity: waypointOpacity }} initial={false}>
        {climb.slice(1, -1).map(([x, y]) => <circle key={x} cx={x} cy={y} r="5" className="workflow-waypoint" />)}
      </motion.g>
      <motion.g style={{ x, y, opacity: aircraftOpacity }} data-object="departure-aircraft" initial={false}>
        <motion.g style={{ scale: aircraftSize }} initial={false}>
          <image href={imagePath('workflow-aircraft')} x="-191" y="-112" width="390" height="119" />
        </motion.g>
      </motion.g>
    </svg>
  )
}

const stagePositions = [
  { stage: 'scenario', from: 0, style: { left: 96, top: 269, width: 320 }, points: [project(35, 155), [420, 639], [372, 591], [372, 425], [96, 425]] },
  { stage: 'trajectory', from: 510, style: { left: 485, top: 216, width: 400 }, points: [climb[2], [848, 423], [735, 384], [485, 384]] },
  { stage: 'fuel', from: 1800, style: { left: 1500, top: 231, width: 320 }, points: [[1346, 290], [1436, 290], [1484, 268]] },
  { stage: 'noise', from: 2190, style: { left: 753, top: 795, width: 500 }, points: [project(350, 195), [904, 723], [808, 767], [753, 767]] },
  { stage: 'residents', from: 2760, style: { left: 1356, top: 763, width: 462 }, points: [project(623, 181), [1250, 719], [1356, 738], [1812, 738]] },
] as const

export function Workflow() {
  const time = useIllustrationTime(3300)

  return (
    <div className="infographic workflow-redesign">
      <header className="infographic-header">
        <h1 id="slide-title" className="slide-title">How the calculator works</h1>
        <p>From a published departure to modelled impacts</p>
      </header>

      <DepartureScene time={time} />
      <svg className="diagram-overlay workflow-leaders" viewBox="0 0 1920 1080" aria-hidden="true">
        {stagePositions.map(({ stage, from, points }) => <Leader key={stage} time={time} from={from} points={points} name={stage} />)}
      </svg>

      <ol className="workflow-callouts" aria-label="Five stages of the MASAR calculator">
        {stages.map(({ id, title, source, description }, index) => {
          const { from, style } = stagePositions[index]
          return (
            <li key={id} style={style} className={'workflow-callout workflow-callout--' + id}>
              <Cue time={time} from={from} name={id}>
                <div className="workflow-callout-heading"><span>{String(index + 1).padStart(2, '0')}</span><h2>{title}</h2></div>
                {id === 'fuel' ? (
                  <p className="workflow-factor"><strong>{departures.co2PerKg}</strong><span>kg CO₂ per kg of fuel</span></p>
                ) : null}
                <p>{description}</p>
                <span className="stage-source">{source}</span>
              </Cue>
            </li>
          )
        })}
      </ol>

      <div className="workflow-caption"><span className="schematic-key" />Illustrative airport and city schematic</div>
      <footer className="infographic-footer workflow-footer">
        <p>Team members built the five stages individually and integrated them into one chain. Layers A1–A6 are complete.</p>
      </footer>
    </div>
  )
}
