import type { Task } from '../entities/Task'

export interface TaskRepository {
  list(): Task[]
  getById(id: string): Task | null
  save(task: Task): void
  remove(id: string): void
}
