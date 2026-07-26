import type { ProfileRepository } from '../repositories/ProfileRepository'
import type { UserProfile } from '../entities/UserProfile'

export class UpdateProfile {
  constructor(private readonly repository: ProfileRepository) {}

  execute(partial: Partial<UserProfile>): UserProfile {
    const updated = { ...this.repository.get(), ...partial }
    this.repository.save(updated)
    return updated
  }
}
