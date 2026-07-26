import { BackButton } from '@/shared/ui/BackButton'
import { TaskHistory } from '../components/TaskHistory'

export function HistoryPage() {
  return (
    <>
      <BackButton to="/" label="Voltar ao início" />
      <h1>Histórico de atividades</h1>
      <p>Veja aqui as tarefas que você já concluiu.</p>
      <TaskHistory />
    </>
  )
}
