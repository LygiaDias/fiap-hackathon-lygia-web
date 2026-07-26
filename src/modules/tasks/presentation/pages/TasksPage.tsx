import { Link } from 'react-router-dom'
import { BackButton } from '@/shared/ui/BackButton'
import { TaskList } from '../components/TaskList'

export function TasksPage() {
  return (
    <>
      <BackButton to="/" label="Voltar ao início" />
      <h1>Minhas tarefas</h1>
      <p>Organize suas atividades com passos simples e lembretes claros.</p>
      <Link to="/tarefas/nova" className="btn btn--primary" style={{ marginBottom: '1.5rem', display: 'inline-flex' }}>
        + Nova tarefa
      </Link>
      <TaskList />
    </>
  )
}
