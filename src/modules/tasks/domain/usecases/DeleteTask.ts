import type { TaskRepository } from '../repositories/TaskRepository'

export class DeleteTask {
  constructor(private readonly repository: TaskRepository) {}

  execute(taskId: string): void {
    this.repository.remove(taskId)
  }
}
