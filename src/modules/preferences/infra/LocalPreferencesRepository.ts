import type { LocalStorageClient } from '@/shared/infra/storage/LocalStorageClient'
import type { PreferencesRepository } from '../domain/repositories/PreferencesRepository'
import { DEFAULT_PREFERENCES, type UserPreferences } from '../domain/entities/UserPreferences'

const STORAGE_KEY = 'seniorease.preferences.v1'

export class LocalPreferencesRepository implements PreferencesRepository {
  constructor(private readonly storage: LocalStorageClient) {}

  get(): UserPreferences {
    const stored = this.storage.read<UserPreferences>(STORAGE_KEY)
    return stored ? { ...DEFAULT_PREFERENCES, ...stored } : DEFAULT_PREFERENCES
  }

  save(preferences: UserPreferences): void {
    this.storage.write(STORAGE_KEY, preferences)
  }
}
