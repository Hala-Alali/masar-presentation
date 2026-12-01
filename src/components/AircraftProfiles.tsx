const profiles = {
  A320: {
    body: 'M11 146 39 136 71 131H327c22 0 47 8 54 24 3 7-14 12-33 13H83c-26 0-56-9-72-16Z',
    tail: 'M38 137 13 81l24 2 61 48-12 10Z',
    tailplane: 'm68 145-48 18-10-3 40-20Z',
    wing: 'M195 150 132 180l35 3 72-31Z',
    engine: 'M186 165h37c9 0 13 3 13 9s-4 11-12 11h-37c-11-1-17-6-17-10 0-5 5-8 16-10Z',
    windowStart: 77,
    windowCount: 37,
    windowGap: 6.45,
    windowY: 142,
    doors: [69, 325],
    windshield: 'm337 136 16 4 8 5h-19Z',
    center: 151,
    length: "37.57 m",
    lengthCenter: 198,
    nacelle: "M209 168v15",
    belly: "M111 162h61m74 0h77",
  },
  B77W: {
    body: 'M12 137 52 126l50-11h551c34 0 69 15 84 37 6 11-12 17-46 19H116c-43 0-80-12-104-25Z',
    tail: 'M69 126 24 10l38 4 118 101-26 18Z',
    tailplane: 'm135 137-97 28-19-5 85-29Z',
    wing: 'm396 141-158 43 43 5 171-44Z',
    engine: 'M378 157h68c13 0 21 7 21 16 0 11-7 19-22 19h-67c-22-1-35-8-35-17 0-8 13-16 35-18Z',
    windowStart: 127,
    windowCount: 74,
    windowGap: 7.12,
    windowY: 130,
    doors: [113, 219, 421, 560, 669],
    windshield: 'm680 125 22 6 13 7h-26Z',
    center: 145,
    length: "73.9 m",
    lengthCenter: 375,
    nacelle: "M440 160v30",
    belly: "M146 162h153m173 0h179",
  },
} as const

export function AircraftProfile({ type }: { type: keyof typeof profiles }) {
  const aircraft = profiles[type]
  const windows = Array.from({ length: aircraft.windowCount }, (_, index) => aircraft.windowStart + index * aircraft.windowGap)
    .filter((x) => aircraft.doors.every((door) => Math.abs(x - door) > 6))

  return (
    <svg viewBox="0 0 750 229" className="aircraft-profile" aria-hidden="true">
      <path className="profile-guide" d={'M0 ' + aircraft.center + 'H748M0 201H748'} />
      <path className="profile-tail" d={aircraft.tail} />
      <path className="profile-body" d={aircraft.body} />
      <path className="profile-panel-line" d={aircraft.belly} />
      <path className="profile-detail" d={aircraft.tailplane} />
      {windows.map((x) => <rect key={x} x={x} y={aircraft.windowY} width="2.5" height="4" rx="1.2" fill="#48657d" />)}
      {aircraft.doors.map((x) => <rect key={x} x={x - 3} y={aircraft.windowY - 4} width="6" height="13" rx="1.5" className="profile-door" />)}
      <path d={aircraft.windshield} fill="#1b3956" />
      <path className="profile-detail" d={aircraft.wing} />
      <path className="profile-body profile-engine" d={aircraft.engine} />
      <path className="profile-panel-line" d={aircraft.nacelle} />
      <path className="profile-dimension" d={type === 'A320' ? 'M11 196v9m0-4h370m0-5v9' : 'M12 196v9m0-4h726m0-5v9'} />
      <text x={aircraft.lengthCenter} y="223" className="profile-length" textAnchor="middle">{aircraft.length}</text>
    </svg>
  )
}
