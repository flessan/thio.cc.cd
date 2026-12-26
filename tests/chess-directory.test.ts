import { describe, expect, it } from 'vitest'
import directory from '../data/chess-directory.json'

describe('chess directory', () => {
  it('contains unique platform identifiers and at least one category per service', () => {
    const ids = directory.platforms.map((platform) => platform.id)
    expect(new Set(ids).size).toBe(ids.length)
    expect(directory.platforms.length).toBeGreaterThan(20)

    for (const platform of directory.platforms) {
      expect(platform.name).toBeTruthy()
      expect(platform.account).toBeTruthy()
      expect(new URL(platform.logo_url).protocol).toMatch(/^https?:$/)
      expect(platform.features.length).toBeGreaterThan(0)
      expect(platform.category.length).toBeGreaterThan(0)
    }
  })

  it('keeps temporarily unavailable services out of the active directory', () => {
    expect(directory.platforms.some((platform) => platform.id === 'chess-net')).toBe(false)
    const chessNet = directory.unavailable_services.find((platform) => platform.id === 'chess-net')
    expect(chessNet).toBeTruthy()
    expect(chessNet?.status).toBe('temporarily_unavailable')
    expect(chessNet?.observed_http_status).toBe(503)
  })

  it('defines every category used by a platform', () => {
    const categoryIds = new Set(directory.categories.map((category) => category.id))

    for (const platform of directory.platforms) {
      for (const category of platform.category) {
        expect(categoryIds.has(category), platform.name + ' uses ' + category).toBe(true)
      }
    }
  })

  it('uses HTTP(S) destinations and leaves profile URLs editable', () => {
    for (const platform of directory.platforms) {
      expect(new URL(platform.url).protocol).toMatch(/^https?:$/)
      if (platform.my_profile_url) {
        expect(new URL(platform.my_profile_url).protocol).toMatch(/^https?:$/)
      }
    }
  })
})
