import type { TaskRepository } from '../repositories/TaskRepository'
import type { Task } from '../entities/Task'

export class GetHistory {
  constructor(private readonly repository: TaskRepository) {}

  execute(): Task[] {
    return this.repository
      .list()
      .filter((task) => task.status === 'completed')
      .sort((a, b) => new Date(b.completedAt ?? 0).getTime() - new Date(a.completedAt ?? 0).getTime())
  }
}
