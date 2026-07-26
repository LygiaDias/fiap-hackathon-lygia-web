import type { PreferencesRepository } from '../repositories/PreferencesRepository'
import type { UserPreferences } from '../entities/UserPreferences'

export class UpdatePreferences {
  constructor(private readonly repository: PreferencesRepository) {}

  execute(partial: Partial<UserPreferences>): UserPreferences {
    const current = this.repository.get()
    const updated = { ...current, ...partial }
    this.repository.save(updated)
    return updated
  }
}
