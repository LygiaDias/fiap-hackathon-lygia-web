import { useParams, Link } from 'react-router-dom'
import { BackButton } from '@/shared/ui/BackButton'
import { useTasks } from '../TasksContext'
import { TaskWizard } from '../components/TaskWizard'

export function TaskDetailPage() {
  const { id } = useParams<{ id: string }>()
  const { getTask } = useTasks()
  const task = id ? getTask(id) : null

  if (!task) {
    return (
      <div className="card">
        <p>Tarefa não encontrada.</p>
        <Link to="/tarefas" className="btn btn--primary">
          Voltar para minhas tarefas
        </Link>
      </div>
    )
  }

  return (
    <>
      <BackButton to="/tarefas" label="Voltar para tarefas" />
      <TaskWizard task={task} />
    </>
  )
}
