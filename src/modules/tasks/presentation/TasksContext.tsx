import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from 'react'
import { localStorageClient } from '@/shared/infra/storage/LocalStorageClient'
import { LocalTaskRepository } from '../infra/LocalTaskRepository'
import { ListTasks } from '../domain/usecases/ListTasks'
import { GetHistory } from '../domain/usecases/GetHistory'
import { CreateTask, type CreateTaskInput } from '../domain/usecases/CreateTask'
import { UpdateTaskStep } from '../domain/usecases/UpdateTaskStep'
import { CompleteTask } from '../domain/usecases/CompleteTask'
import { DeleteTask } from '../domain/usecases/DeleteTask'
import type { Task } from '../domain/entities/Task'

const repository = new LocalTaskRepository(localStorageClient)
const listTasksUseCase = new ListTasks(repository)
const getHistoryUseCase = new GetHistory(repository)
const createTaskUseCase = new CreateTask(repository)
const updateTaskStepUseCase = new UpdateTaskStep(repository)
const completeTaskUseCase = new CompleteTask(repository)
const deleteTaskUseCase = new DeleteTask(repository)

interface TasksContextValue {
  tasks: Task[]
  history: Task[]
  getTask(id: string): Task | null
  createTask(input: CreateTaskInput): Task
  toggleStep(taskId: string, stepId: string, done: boolean): void
  completeTask(taskId: string): void
  deleteTask(taskId: string): void
}

const TasksContext = createContext<TasksContextValue | null>(null)

export function TasksProvider({ children }: { children: ReactNode }) {
  const [tasks, setTasks] = useState<Task[]>(() => listTasksUseCase.execute())
  const [history, setHistory] = useState<Task[]>(() => getHistoryUseCase.execute())

  const refresh = useCallback(() => {
    setTasks(listTasksUseCase.execute())
    setHistory(getHistoryUseCase.execute())
  }, [])

  const getTask = useCallback((id: string) => repository.getById(id), [])

  const createTask = useCallback((input: CreateTaskInput) => {
    const task = createTaskUseCase.execute(input)
    refresh()
    return task
  }, [refresh])

  const toggleStep = useCallback((taskId: string, stepId: string, done: boolean) => {
    updateTaskStepUseCase.execute(taskId, stepId, done)
    refresh()
  }, [refresh])

  const completeTask = useCallback((taskId: string) => {
    completeTaskUseCase.execute(taskId)
    refresh()
  }, [refresh])

  const deleteTask = useCallback((taskId: string) => {
    deleteTaskUseCase.execute(taskId)
    refresh()
  }, [refresh])

  const value = useMemo(
    () => ({ tasks, history, getTask, createTask, toggleStep, completeTask, deleteTask }),
    [tasks, history, getTask, createTask, toggleStep, completeTask, deleteTask],
  )

  return <TasksContext.Provider value={value}>{children}</TasksContext.Provider>
}

export function useTasks(): TasksContextValue {
  const context = useContext(TasksContext)
  if (!context) {
    throw new Error('useTasks deve ser usado dentro de um TasksProvider.')
  }
  return context
}
