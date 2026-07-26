import type { ProfileRepository } from '../repositories/ProfileRepository'
import type { UserProfile } from '../entities/UserProfile'

export class GetProfile {
  constructor(private readonly repository: ProfileRepository) {}

  execute(): UserProfile {
    return this.repository.get()
  }
}
