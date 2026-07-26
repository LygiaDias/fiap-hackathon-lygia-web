import type { TaskRepository } from '../repositories/TaskRepository'
import type { Task } from '../entities/Task'

export class CompleteTask {
  constructor(private readonly repository: TaskRepository) {}

  execute(taskId: string): Task {
    const task = this.repository.getById(taskId)
    if (!task) {
      throw new Error('Tarefa não encontrada.')
    }

    const updated: Task = {
      ...task,
      steps: task.steps.map((step) => ({ ...step, done: true })),
      status: 'completed',
      completedAt: new Date().toISOString(),
    }

    this.repository.save(updated)
    return updated
  }
}
