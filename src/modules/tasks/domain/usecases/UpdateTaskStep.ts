import type { TaskRepository } from '../repositories/TaskRepository'
import type { Task } from '../entities/Task'

export class UpdateTaskStep {
  constructor(private readonly repository: TaskRepository) {}

  execute(taskId: string, stepId: string, done: boolean): Task {
    const task = this.repository.getById(taskId)
    if (!task) {
      throw new Error('Tarefa não encontrada.')
    }

    const steps = task.steps.map((step) => (step.id === stepId ? { ...step, done } : step))
    const allDone = steps.length > 0 && steps.every((step) => step.done)

    const updated: Task = {
      ...task,
      steps,
      status: allDone ? task.status : 'in_progress',
    }

    this.repository.save(updated)
    return updated
  }
}
