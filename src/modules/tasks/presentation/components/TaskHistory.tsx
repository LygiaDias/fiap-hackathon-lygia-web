import { useTasks } from '../TasksContext'

export function TaskHistory() {
  const { history } = useTasks()

  if (history.length === 0) {
    return (
      <div className="card">
        <p>Nenhuma tarefa concluída ainda. Suas tarefas concluídas aparecerão aqui.</p>
      </div>
    )
  }

  return (
    <div>
      {history.map((task) => (
        <article key={task.id} className="card">
          <h3>{task.title}</h3>
          {task.completedAt && <p>Concluída em {new Date(task.completedAt).toLocaleString('pt-BR')}</p>}
        </article>
      ))}
    </div>
  )
}
