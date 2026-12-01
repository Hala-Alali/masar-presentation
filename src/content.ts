export const stages = [
  {
    id: 'scenario',
    title: 'Scenario',
    description: 'Select a route, an aircraft and daily departures.',
    source: 'Map 2',
  },
  {
    id: 'trajectory',
    title: 'Trajectory',
    description: 'Simulate a climb following the published route exactly.',
    source: 'eAIP data',
  },
  {
    id: 'fuel',
    title: 'Fuel and CO₂',
    description: 'Model fuel, then estimate CO₂ from the fuel burn.',
    source: 'OpenAP',
  },
  {
    id: 'noise',
    title: 'Noise',
    description: 'Calculate the modelled noise footprint of one departure.',
    source: 'ECAC Doc 29',
  },
  {
    id: 'residents',
    title: 'Residents',
    description: 'Use a 100 m grid to estimate exposed residents and identify the nearest neighbourhoods.',
    source: 'WorldPop',
  },
] as const

// Fuel and exposure figures come from slides 9–10 and their speaker notes.
export const findings = {
  altitudeFt: 10_000,
  noiseThresholdDb: 65,
  aircraft: [
    { type: 'A320', fuelKg: 643, residents: 39_000 },
    { type: 'B77W', fuelKg: 2_673, residents: 104_000 },
  ],
  observationDate: '1 October 2026',
  runway: { identifier: '34C', routes: 8, sharedDistanceNm: 31 },
  cap: { altitudeFt: 9_000, routes: ['EGPOB 2W', 'RIBAM 2W'], fuelKg: 1_229 },
  assumptions: { massPercentMaximum: 80 },
} as const

export const formatNumber = new Intl.NumberFormat('en-GB').format
