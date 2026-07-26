import type { LocalStorageClient } from '@/shared/infra/storage/LocalStorageClient'
import type { ProfileRepository } from '../domain/repositories/ProfileRepository'
import { DEFAULT_PROFILE, type UserProfile } from '../domain/entities/UserProfile'

const STORAGE_KEY = 'seniorease.profile.v1'

export class LocalProfileRepository implements ProfileRepository {
  constructor(private readonly storage: LocalStorageClient) {}

  get(): UserProfile {
    const stored = this.storage.read<UserProfile>(STORAGE_KEY)
    return stored ? { ...DEFAULT_PROFILE, ...stored } : DEFAULT_PROFILE
  }

  save(profile: UserProfile): void {
    this.storage.write(STORAGE_KEY, profile)
  }
}
