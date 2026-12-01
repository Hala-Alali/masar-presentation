export const references = {
  copilot: 'https://m40aha.github.io/oejn-noise-population/map2-copilot/',
  demo: 'https://m-alghazali.github.io/Research-and-Innovation-department-SANS-project/map-2/',
  repository: 'https://github.com/M-AlGhazali/Research-and-Innovation-department-SANS-project',
  airportTraffic: 'https://www.stats.gov.sa/en/w/news/191',
}

export const departures = {
  runways: ['34C', '34L'],
  routesPerRunway: 8,
  aircraft: ['A320', 'A20N', 'B77W'],
  co2PerKg: 3.16,
  example: {
    sid: 'ISLAM 2W',
    runway: '34C',
    aircraft: 'A320',
    co2Kg: 2_033,
    neighbourhood: 'South Abhur',
    neighbourhoodArabic: 'أبحر الجنوبية',
    peakDb: 70,
    departuresPerDay: 10,
    fuelTonnesPerDay: 6.4,
    co2TonnesPerDay: 20,
  },
} as const

export const routeCount = departures.runways.length * departures.routesPerRunway
export const caseCount = routeCount * departures.aircraft.length
