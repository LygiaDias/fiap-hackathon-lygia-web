import { Link } from 'react-router-dom'
import { useProfile } from '@/modules/profile/presentation/ProfileContext'
import { useTasks } from '@/modules/tasks/presentation/TasksContext'
import { ShortcutCard } from '@/shared/ui/ShortcutCard'
import { IconSliders, IconChecklist, IconHistory, IconUser, IconArrowRight } from '@/shared/ui/icons'

export function HomePage() {
  const { profile } = useProfile()
  const { tasks, history } = useTasks()

  const pendingCount = tasks.length
  const completedCount = history.length
  const hasTasks = pendingCount > 0
  const firstName = profile.name.trim().split(' ')[0]

  return (
    <>
      <section className="hero">
        <p className="eyebrow">SeniorEase</p>
        <h1>{firstName ? `Olá, ${firstName}!` : 'Bem-vindo(a) ao SeniorEase'}</h1>
        <p className="hero__subtitle">
          {hasTasks
            ? `Você tem ${pendingCount} ${pendingCount === 1 ? 'tarefa pendente' : 'tarefas pendentes'}${
                completedCount > 0 ? ` e já concluiu ${completedCount} no total` : ''
              }.`
            : 'Organize suas atividades com passos simples, lembretes claros e no seu próprio ritmo.'}
        </p>
        <Link to={hasTasks ? '/tarefas' : '/tarefas/nova'} className="btn btn--primary btn--large">
          {hasTasks ? 'Ver minhas tarefas' : 'Criar minha primeira tarefa'}
          <IconArrowRight />
        </Link>
      </section>

      <h2 className="section-title">Atalhos</h2>
      <div className="shortcut-grid">
        <ShortcutCard
          to="/personalizacao"
          icon={<IconSliders />}
          title="Personalização"
          description="Ajuste fonte, contraste, espaçamento e mais."
        />
        <ShortcutCard
          to="/tarefas"
          icon={<IconChecklist />}
          title="Tarefas"
          description="Organize suas atividades passo a passo."
        />
        <ShortcutCard
          to="/historico"
          icon={<IconHistory />}
          title="Histórico"
          description="Veja tudo o que você já concluiu."
        />
        <ShortcutCard
          to="/perfil"
          icon={<IconUser />}
          title="Perfil"
          description="Seus dados e preferências de lembretes."
        />
      </div>
    </>
  )
}
