import type { PreferencesRepository } from '../repositories/PreferencesRepository'
import { DEFAULT_PREFERENCES, type UserPreferences } from '../entities/UserPreferences'

export class ResetPreferences {
  constructor(private readonly repository: PreferencesRepository) {}

  execute(): UserPreferences {
    this.repository.save(DEFAULT_PREFERENCES)
    return DEFAULT_PREFERENCES
  }
}
