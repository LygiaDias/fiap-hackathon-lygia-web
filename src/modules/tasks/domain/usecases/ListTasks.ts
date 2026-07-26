import type { TaskRepository } from '../repositories/TaskRepository'
import type { Task } from '../entities/Task'

export class ListTasks {
  constructor(private readonly repository: TaskRepository) {}

  execute(): Task[] {
    return this.repository
      .list()
      .filter((task) => task.status !== 'completed')
      .sort((a, b) => new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime())
  }
}
