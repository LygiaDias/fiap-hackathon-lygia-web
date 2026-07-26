import { BackButton } from '@/shared/ui/BackButton'
import { TaskForm } from '../components/TaskForm'

export function NewTaskPage() {
  return (
    <>
      <BackButton to="/tarefas" label="Voltar para tarefas" />
      <h1>Nova tarefa</h1>
      <TaskForm />
    </>
  )
}
