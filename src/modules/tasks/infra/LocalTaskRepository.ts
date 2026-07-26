import type { LocalStorageClient } from '@/shared/infra/storage/LocalStorageClient'
import type { TaskRepository } from '../domain/repositories/TaskRepository'
import type { Task } from '../domain/entities/Task'

const STORAGE_KEY = 'seniorease.tasks.v1'

export class LocalTaskRepository implements TaskRepository {
  constructor(private readonly storage: LocalStorageClient) {}

  list(): Task[] {
    return this.storage.read<Task[]>(STORAGE_KEY) ?? []
  }

  getById(id: string): Task | null {
    return this.list().find((task) => task.id === id) ?? null
  }

  save(task: Task): void {
    const tasks = this.list()
    const index = tasks.findIndex((existing) => existing.id === task.id)
    if (index === -1) {
      tasks.push(task)
    } else {
      tasks[index] = task
    }
    this.storage.write(STORAGE_KEY, tasks)
  }

  remove(id: string): void {
    this.storage.write(
      STORAGE_KEY,
      this.list().filter((task) => task.id !== id),
    )
  }
}
