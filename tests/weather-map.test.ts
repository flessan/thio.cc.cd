import { describe, expect, it } from 'vitest'
import {
  buildWeatherProvincePaths,
  projectWeatherPoint
} from '../.vitepress/theme/kerja/weather-map'

describe('lightweight weather map helpers', () => {
  it('projects Indonesian coordinates into the local map viewBox', () => {
    expect(projectWeatherPoint(-2.6, 118.05)).toEqual({
      x: 400,
      y: 160
    })
  })

  it('rejects missing and out-of-country coordinates', () => {
    expect(projectWeatherPoint(null, null)).toBeNull()
    expect(projectWeatherPoint(35, 118)).toBeNull()
    expect(projectWeatherPoint(0, 160)).toBeNull()
  })

  it('builds SVG outlines from polygon and multipolygon features', () => {
    const paths = buildWeatherProvincePaths({
      features: [
        {
          properties: { code: '63', name: 'South Kalimantan', island: 'kalimantan' },
          geometry: {
            coordinates: [[
              [114, -4],
              [116, -4],
              [116, -2],
              [114, -2],
              [114, -4]
            ]]
          }
        },
        {
          properties: { code: '94', name: 'Papua', island: 'papua' },
          geometry: {
            coordinates: [
              [[136, -4], [137, -4], [137, -3], [136, -3], [136, -4]],
              [[138, -5], [139, -5], [139, -4], [138, -4], [138, -5]]
            ]
          }
        }
      ]
    })

    expect(paths).toHaveLength(2)
    expect(paths[0].key).toBe('63')
    expect(paths[0].d.startsWith('M')).toBe(true)
    expect(paths[1].d.match(/M/g)).toHaveLength(2)
  })

  it('returns an empty array for invalid map payloads', () => {
    expect(buildWeatherProvincePaths(null)).toEqual([])
    expect(buildWeatherProvincePaths({ features: [] })).toEqual([])
  })
})
