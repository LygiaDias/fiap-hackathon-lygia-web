import { Link } from 'react-router-dom'
import { useTasks } from '../TasksContext'
import { TaskItem } from './TaskItem'

export function TaskList() {
  const { tasks } = useTasks()

  if (tasks.length === 0) {
    return (
      <div className="card">
        <p>Você ainda não tem tarefas. Que tal criar a primeira?</p>
        <Link to="/tarefas/nova" className="btn btn--primary">
          Criar minha primeira tarefa
        </Link>
      </div>
    )
  }

  return (
    <div>
      {tasks.map((task) => (
        <TaskItem key={task.id} task={task} />
      ))}
    </div>
  )
}
