import { describe, it, expect, beforeEach } from 'vitest'
import type { TaskRepository } from '../repositories/TaskRepository'
import type { Task } from '../entities/Task'
import { CreateTask } from './CreateTask'
import { UpdateTaskStep } from './UpdateTaskStep'
import { CompleteTask } from './CompleteTask'
import { DeleteTask } from './DeleteTask'
import { ListTasks } from './ListTasks'
import { GetHistory } from './GetHistory'

class InMemoryTaskRepository implements TaskRepository {
  private tasks: Task[] = []

  list(): Task[] {
    return this.tasks
  }

  getById(id: string): Task | null {
    return this.tasks.find((task) => task.id === id) ?? null
  }

  save(task: Task): void {
    const index = this.tasks.findIndex((existing) => existing.id === task.id)
    if (index === -1) {
      this.tasks.push(task)
    } else {
      this.tasks[index] = task
    }
  }

  remove(id: string): void {
    this.tasks = this.tasks.filter((task) => task.id !== id)
  }
}

describe('tasks use cases', () => {
  let repository: InMemoryTaskRepository

  beforeEach(() => {
    repository = new InMemoryTaskRepository()
  })

  it('CreateTask rejects an empty title', () => {
    expect(() =>
      new CreateTask(repository).execute({ title: '   ', description: '', stepDescriptions: [], reminder: null }),
    ).toThrow()
  })

  it('CreateTask stores a pending task with trimmed, non-empty steps', () => {
    const task = new CreateTask(repository).execute({
      title: 'Tomar remédio',
      description: 'Remédio da manhã',
      stepDescriptions: ['Pegar o remédio', '  ', 'Tomar com água'],
      reminder: null,
    })

    expect(task.status).toBe('pending')
    expect(task.steps).toHaveLength(2)
    expect(task.steps.every((step) => !step.done)).toBe(true)
    expect(repository.getById(task.id)).toEqual(task)
  })

  it('UpdateTaskStep marks a single step done and moves the task to in_progress', () => {
    const task = new CreateTask(repository).execute({
      title: 'Organizar remédios',
      description: '',
      stepDescriptions: ['Separar caixas', 'Guardar na gaveta'],
      reminder: null,
    })

    const updated = new UpdateTaskStep(repository).execute(task.id, task.steps[0].id, true)

    expect(updated.status).toBe('in_progress')
    expect(updated.steps.find((step) => step.id === task.steps[0].id)?.done).toBe(true)
    expect(updated.steps.find((step) => step.id === task.steps[1].id)?.done).toBe(false)
  })

  it('CompleteTask marks every step done, sets status completed and stamps completedAt', () => {
    const task = new CreateTask(repository).execute({
      title: 'Ligar para o médico',
      description: '',
      stepDescriptions: ['Pegar o telefone', 'Discar o número'],
      reminder: null,
    })

    const completed = new CompleteTask(repository).execute(task.id)

    expect(completed.status).toBe('completed')
    expect(completed.completedAt).not.toBeNull()
    expect(completed.steps.every((step) => step.done)).toBe(true)
  })

  it('ListTasks excludes completed tasks and GetHistory only returns them', () => {
    const active = new CreateTask(repository).execute({
      title: 'Tarefa ativa',
      description: '',
      stepDescriptions: [],
      reminder: null,
    })
    const toComplete = new CreateTask(repository).execute({
      title: 'Tarefa concluída',
      description: '',
      stepDescriptions: [],
      reminder: null,
    })
    new CompleteTask(repository).execute(toComplete.id)

    const activeList = new ListTasks(repository).execute()
    const history = new GetHistory(repository).execute()

    expect(activeList.map((task) => task.id)).toEqual([active.id])
    expect(history.map((task) => task.id)).toEqual([toComplete.id])
  })

  it('DeleteTask removes the task from the repository', () => {
    const task = new CreateTask(repository).execute({
      title: 'Tarefa para excluir',
      description: '',
      stepDescriptions: [],
      reminder: null,
    })

    new DeleteTask(repository).execute(task.id)

    expect(repository.getById(task.id)).toBeNull()
  })
})
