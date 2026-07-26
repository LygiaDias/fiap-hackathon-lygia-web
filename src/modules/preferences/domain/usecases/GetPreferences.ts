import type { PreferencesRepository } from '../repositories/PreferencesRepository'
import type { UserPreferences } from '../entities/UserPreferences'

export class GetPreferences {
  constructor(private readonly repository: PreferencesRepository) {}

  execute(): UserPreferences {
    return this.repository.get()
  }
}
