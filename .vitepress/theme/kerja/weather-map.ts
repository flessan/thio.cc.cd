/**
 * Small geometry helpers for the weather map preview.
 *
 * The preview deliberately uses the site's bundled province outlines and SVG,
 * not Leaflet, external tile servers, or a map SDK.
 */
export const WEATHER_MAP_VIEWBOX = '0 0 800 320'

const BOUNDS = {
  west: 94.5,
  east: 141.6,
  south: -11.6,
  north: 6.4
}

export interface WeatherMapPoint {
  x: number
  y: number
}

export interface WeatherProvincePath {
  key: string
  name: string
  island: string
  d: string
}

type Position = number[]

function isPosition(value: unknown): value is Position {
  return (
    Array.isArray(value) &&
    value.length >= 2 &&
    typeof value[0] === 'number' &&
    Number.isFinite(value[0]) &&
    typeof value[1] === 'number' &&
    Number.isFinite(value[1])
  )
}

function collectRings(value: unknown, rings: Position[][] = []): Position[][] {
  if (!Array.isArray(value)) return rings
  if (value.length >= 4 && value.every(isPosition)) {
    rings.push(value as Position[])
    return rings
  }
  value.forEach((child) => collectRings(child, rings))
  return rings
}

function project(longitude: number, latitude: number): WeatherMapPoint | null {
  if (
    !Number.isFinite(longitude) ||
    !Number.isFinite(latitude) ||
    longitude < BOUNDS.west ||
    longitude > BOUNDS.east ||
    latitude < BOUNDS.south ||
    latitude > BOUNDS.north
  ) {
    return null
  }

  const padX = 16
  const padY = 12
  return {
    x: padX + ((longitude - BOUNDS.west) / (BOUNDS.east - BOUNDS.west)) * (800 - padX * 2),
    y: padY + ((BOUNDS.north - latitude) / (BOUNDS.north - BOUNDS.south)) * (320 - padY * 2)
  }
}

export function projectWeatherPoint(
  latitude: number | null | undefined,
  longitude: number | null | undefined
): WeatherMapPoint | null {
  if (typeof latitude !== 'number' || typeof longitude !== 'number') return null
  return project(longitude, latitude)
}

export function buildWeatherProvincePaths(value: unknown): WeatherProvincePath[] {
  if (!value || typeof value !== 'object') return []
  const collection = value as { features?: unknown }
  if (!Array.isArray(collection.features)) return []

  const result: WeatherProvincePath[] = []
  collection.features.forEach((rawFeature, index) => {
    if (!rawFeature || typeof rawFeature !== 'object') return
    const feature = rawFeature as {
      properties?: { code?: unknown; name?: unknown; island?: unknown }
      geometry?: { coordinates?: unknown }
    }
    const rings = collectRings(feature.geometry?.coordinates)
    if (!rings.length) return

    const d = rings
      .map((ring) => {
        const points = ring
          .map((position) => project(position[0], position[1]))
          .filter((point): point is WeatherMapPoint => point !== null)
        if (points.length < 3) return ''
        return `M${points.map((point) => `${point.x.toFixed(1)} ${point.y.toFixed(1)}`).join('L')}Z`
      })
      .filter(Boolean)
      .join(' ')

    if (!d) return
    const code = typeof feature.properties?.code === 'string' ? feature.properties.code : String(index)
    result.push({
      key: code,
      name: typeof feature.properties?.name === 'string' ? feature.properties.name : 'Province',
      island: typeof feature.properties?.island === 'string' ? feature.properties.island : '',
      d
    })
  })
  return result
}
