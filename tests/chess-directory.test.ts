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
      expect(platform.features.length).toBeGreaterThan(0)
      expect(platform.category.length).toBeGreaterThan(0)
    }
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
