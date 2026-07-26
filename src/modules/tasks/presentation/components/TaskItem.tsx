import { Link } from 'react-router-dom'
import type { Task } from '../../domain/entities/Task'
import { isTaskOverdue } from '../../domain/entities/Task'
import { useTasks } from '../TasksContext'
import { useConfirmation } from '@/shared/contexts/ConfirmationContext'
import { useToast } from '@/shared/contexts/ToastContext'
import { usePreferences } from '@/modules/preferences/presentation/PreferencesContext'
import { Button } from '@/shared/ui/Button'

export function TaskItem({ task }: { task: Task }) {
  const { deleteTask } = useTasks()
  const { confirm } = useConfirmation()
  const { notify } = useToast()
  const { preferences } = usePreferences()

  const doneCount = task.steps.filter((step) => step.done).length
  const overdue = isTaskOverdue(task)

  async function handleDelete() {
    const confirmed = await confirm({
      title: 'Excluir tarefa',
      message: `Tem certeza que deseja excluir "${task.title}"? Essa ação não pode ser desfeita.`,
      tone: 'danger',
      confirmLabel: 'Excluir',
      force: true,
    })
    if (confirmed) {
      deleteTask(task.id)
      notify('Tarefa excluída.', 'info')
    }
  }

  return (
    <article className="card">
      <h3>{task.title}</h3>
      {task.description && <p className="advanced-only">{task.description}</p>}
      {task.steps.length > 0 && (
        <p>
          Progresso: {doneCount} de {task.steps.length} passos concluídos
        </p>
      )}
      {task.reminder && preferences.remindersEnabled && (
        <p style={{ color: overdue ? 'var(--color-danger)' : undefined, fontWeight: overdue ? 700 : undefined }}>
          {overdue ? 'Atrasado — ' : 'Lembrete: '}
          {task.reminder.message} ({new Date(task.reminder.datetime).toLocaleString('pt-BR')})
        </p>
      )}
      <div className="modal__actions" style={{ justifyContent: 'flex-start' }}>
        <Link to={`/tarefas/${task.id}`} className="btn btn--primary">
          Executar
        </Link>
        <Button variant="danger" onClick={handleDelete}>
          Excluir
        </Button>
      </div>
    </article>
  )
}
