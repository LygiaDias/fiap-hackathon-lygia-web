import type { UserPreferences } from '../entities/UserPreferences'

export interface PreferencesRepository {
  get(): UserPreferences
  save(preferences: UserPreferences): void
}
