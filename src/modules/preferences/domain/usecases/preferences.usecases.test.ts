import { describe, it, expect, beforeEach } from 'vitest'
import type { PreferencesRepository } from '../repositories/PreferencesRepository'
import { DEFAULT_PREFERENCES, type UserPreferences } from '../entities/UserPreferences'
import { GetPreferences } from './GetPreferences'
import { UpdatePreferences } from './UpdatePreferences'
import { ResetPreferences } from './ResetPreferences'

class InMemoryPreferencesRepository implements PreferencesRepository {
  private stored: UserPreferences = { ...DEFAULT_PREFERENCES }

  get(): UserPreferences {
    return this.stored
  }

  save(preferences: UserPreferences): void {
    this.stored = preferences
  }
}

describe('preferences use cases', () => {
  let repository: InMemoryPreferencesRepository

  beforeEach(() => {
    repository = new InMemoryPreferencesRepository()
  })

  it('GetPreferences returns the defaults when nothing was changed', () => {
    expect(new GetPreferences(repository).execute()).toEqual(DEFAULT_PREFERENCES)
  })

  it('UpdatePreferences merges a partial change and persists it', () => {
    const updated = new UpdatePreferences(repository).execute({ fontScale: 'x-large' })

    expect(updated.fontScale).toBe('x-large')
    expect(updated.contrast).toBe(DEFAULT_PREFERENCES.contrast)
    expect(repository.get().fontScale).toBe('x-large')
  })

  it('ResetPreferences restores the defaults after changes were made', () => {
    new UpdatePreferences(repository).execute({ fontScale: 'x-large', contrast: 'maximum' })

    const reset = new ResetPreferences(repository).execute()

    expect(reset).toEqual(DEFAULT_PREFERENCES)
    expect(repository.get()).toEqual(DEFAULT_PREFERENCES)
  })
})
