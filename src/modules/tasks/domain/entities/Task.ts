export interface TaskStep {
  id: string
  description: string
  done: boolean
}

export interface TaskReminder {
  message: string
  /** ISO datetime string. */
  datetime: string
}

export type TaskStatus = 'pending' | 'in_progress' | 'completed'

export interface Task {
  id: string
  title: string
  description: string
  steps: TaskStep[]
  reminder: TaskReminder | null
  status: TaskStatus
  createdAt: string
  completedAt: string | null
}

export function isTaskOverdue(task: Task, now: Date = new Date()): boolean {
  if (!task.reminder || task.status === 'completed') return false
  return new Date(task.reminder.datetime).getTime() < now.getTime()
}
