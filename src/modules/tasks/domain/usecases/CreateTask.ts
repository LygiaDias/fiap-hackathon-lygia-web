import type { TaskRepository } from '../repositories/TaskRepository'
import type { Task, TaskReminder } from '../entities/Task'

export interface CreateTaskInput {
  title: string
  description: string
  stepDescriptions: string[]
  reminder: TaskReminder | null
}

export class CreateTask {
  constructor(private readonly repository: TaskRepository) {}

  execute(input: CreateTaskInput): Task {
    const title = input.title.trim()
    if (!title) {
      throw new Error('O título da tarefa não pode estar vazio.')
    }

    const task: Task = {
      id: crypto.randomUUID(),
      title,
      description: input.description.trim(),
      steps: input.stepDescriptions
        .map((description) => description.trim())
        .filter((description) => description.length > 0)
        .map((description) => ({
          id: crypto.randomUUID(),
          description,
          done: false,
        })),
      reminder: input.reminder,
      status: 'pending',
      createdAt: new Date().toISOString(),
      completedAt: null,
    }

    this.repository.save(task)
    return task
  }
}
